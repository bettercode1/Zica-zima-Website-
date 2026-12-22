import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps } from 'firebase/app';
import {
  collection,
  doc,
  getDoc,
  getFirestore,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore';
import { logger } from '@/lib/logger';
import {
  WORKSHOP_ENQUIRY_TYPE,
  WORKSHOP_SEAT_LIMIT,
  WORKSHOP_SOURCE,
  formatWorkshopDateLabel,
  isAllowedWorkshopDate,
  isWorkshopBrand,
  isWorkshopCourse,
  isWorkshopSlot,
  isWorkshopStage,
  listUpcomingWorkshopSaturdays,
} from '@/lib/workshop';

export const dynamic = 'force-dynamic';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function getDb() {
  const app =
    getApps().length === 0
      ? initializeApp(firebaseConfig, 'workshop-server')
      : getApps().find((item) => item.name === 'workshop-server') ??
        initializeApp(firebaseConfig, 'workshop-server');
  return getFirestore(app);
}

function readSeatCount(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

function normalizePhone(raw: string): string {
  return raw.replace(/\D/g, '').replace(/^0+/, '');
}

export async function GET() {
  try {
    const db = getDb();
    const saturdays = listUpcomingWorkshopSaturdays();
    const dates = await Promise.all(
      saturdays.map(async (saturday) => {
        const snapshot = await getDoc(doc(db, 'workshop_capacity', saturday.value));
        const count = snapshot.exists() ? readSeatCount(snapshot.data()?.count) : 0;
        const remaining = Math.max(WORKSHOP_SEAT_LIMIT - count, 0);
        return {
          date: saturday.value,
          remaining,
          full: remaining === 0,
        };
      })
    );

    return NextResponse.json({ dates, limit: WORKSHOP_SEAT_LIMIT }, { status: 200 });
  } catch (err) {
    logger.error('[Workshop] Availability error:', err);
    return NextResponse.json({ error: 'Could not load seat availability.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = normalizePhone(typeof body.phone === 'string' ? body.phone : String(body.phone ?? ''));
    const email = typeof body.email === 'string' && body.email.trim() ? body.email.trim() : null;
    const stage = typeof body.stage === 'string' ? body.stage.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const course = typeof body.course === 'string' ? body.course.trim() : '';
    const workshopDate = typeof body.workshopDate === 'string' ? body.workshopDate.trim() : '';
    const workshopSlot = typeof body.workshopSlot === 'string' ? body.workshopSlot.trim() : '';
    const pageUrl = typeof body.pageUrl === 'string' && body.pageUrl.trim() ? body.pageUrl.trim() : null;

    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required.' }, { status: 400 });
    }
    if (phone.length < 10) {
      return NextResponse.json({ error: 'Please enter a valid phone number.' }, { status: 400 });
    }
    if (!isWorkshopStage(stage)) {
      return NextResponse.json({ error: 'Please choose your current stage.' }, { status: 400 });
    }
    if (!isWorkshopBrand(category)) {
      return NextResponse.json({ error: 'Please choose a category.' }, { status: 400 });
    }
    if (!isWorkshopCourse(course, category)) {
      return NextResponse.json({ error: 'Please choose a course.' }, { status: 400 });
    }
    if (!isAllowedWorkshopDate(workshopDate)) {
      return NextResponse.json({ error: 'Please choose an upcoming Saturday from 2 January 2027.' }, { status: 400 });
    }
    if (!isWorkshopSlot(workshopSlot)) {
      return NextResponse.json({ error: 'Please choose a time slot.' }, { status: 400 });
    }

    const db = getDb();
    const capacityRef = doc(db, 'workshop_capacity', workshopDate);
    const enquiryRef = doc(collection(db, 'enquiries'));
    const dateLabel = formatWorkshopDateLabel(workshopDate);
    const message = `Saturday workshop on ${dateLabel}, ${workshopSlot}. ${stage}.`;

    await runTransaction(db, async (transaction) => {
      const capacitySnap = await transaction.get(capacityRef);
      const currentCount = capacitySnap.exists() ? readSeatCount(capacitySnap.data()?.count) : 0;
      if (currentCount >= WORKSHOP_SEAT_LIMIT) {
        throw new Error('WORKSHOP_FULL');
      }

      transaction.set(enquiryRef, {
        name,
        phone,
        email,
        course,
        category,
        stage,
        message,
        pageUrl,
        status: 'new',
        source: WORKSHOP_SOURCE,
        enquiryType: WORKSHOP_ENQUIRY_TYPE,
        workshopDate,
        workshopSlot,
        submittedAt: serverTimestamp(),
      });

      transaction.set(capacityRef, {
        date: workshopDate,
        count: currentCount + 1,
        limit: WORKSHOP_SEAT_LIMIT,
        updatedAt: serverTimestamp(),
      });
    });

    logger.box('WORKSHOP', `Firestore saved → enquiries/${enquiryRef.id}`);

    return NextResponse.json(
      {
        success: true,
        firebaseSaved: true,
        docId: enquiryRef.id,
        collection: 'enquiries',
      },
      { status: 200 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === 'WORKSHOP_FULL') {
      return NextResponse.json(
        { error: 'This Saturday already has 25 registrations. Please choose another date.' },
        { status: 409 }
      );
    }
    logger.error('[Workshop] Error:', err);
    return NextResponse.json(
      { error: 'Failed to save registration. Please try again.' },
      { status: 500 }
    );
  }
}
