import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps } from 'firebase/app';
import { addDoc, collection, getFirestore, serverTimestamp } from 'firebase/firestore';
import { isEnquiryInterest } from '@/lib/courses';
import { logger } from '@/lib/logger';
import { sendEnquiryMail } from '@/lib/enquiryMail';
import {
  WORKSHOP_ENQUIRY_TYPE,
  WORKSHOP_SOURCE,
  isWorkshopSlot,
  isWorkshopStage,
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

function normalizePhone(raw: string): string {
  return raw.replace(/\D/g, '').replace(/^0+/, '');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = normalizePhone(typeof body.phone === 'string' ? body.phone : String(body.phone ?? ''));
    const email = typeof body.email === 'string' && body.email.trim() ? body.email.trim() : null;
    const stage = typeof body.stage === 'string' ? body.stage.trim() : '';
    const course = typeof body.course === 'string' ? body.course.trim() : '';
    const location = typeof body.location === 'string' ? body.location.trim() : '';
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
    if (!isEnquiryInterest(course)) {
      return NextResponse.json({ error: 'Please choose what you want to learn.' }, { status: 400 });
    }
    if (!location) {
      return NextResponse.json({ error: 'Please enter your area.' }, { status: 400 });
    }
    if (!isWorkshopSlot(workshopSlot)) {
      return NextResponse.json({ error: 'Please choose a session time.' }, { status: 400 });
    }

    const message = `Saturday demo lecture, ${workshopSlot}. ${stage}. Area: ${location}.`;
    const mailPromise = sendEnquiryMail({
      kind: 'Demo lecture registration',
      name,
      phone,
      email,
      course,
      location,
      slot: workshopSlot,
      stage,
      source: WORKSHOP_SOURCE,
      pageUrl,
    });

    let docId: string | null = null;
    try {
      const db = getDb();
      const docRef = await addDoc(collection(db, 'enquiries'), {
        name,
        phone,
        email,
        course,
        category: course,
        location,
        stage,
        message,
        pageUrl,
        status: 'new',
        source: WORKSHOP_SOURCE,
        enquiryType: WORKSHOP_ENQUIRY_TYPE,
        workshopSlot,
        submittedAt: serverTimestamp(),
      });
      docId = docRef.id;
      logger.box('WORKSHOP', `Firestore saved → enquiries/${docRef.id}`);
    } catch (dbErr) {
      logger.error('[Workshop] Firestore save failed:', dbErr);
    }

    const emailed = await mailPromise;
    if (!docId && !emailed) {
      throw new Error('Registration was neither saved nor emailed');
    }

    return NextResponse.json(
      {
        success: true,
        firebaseSaved: Boolean(docId),
        emailed,
        docId,
        collection: 'enquiries',
      },
      { status: 200 }
    );
  } catch (err) {
    logger.error('[Workshop] Error:', err);
    return NextResponse.json(
      { error: 'Failed to save registration. Please try again.' },
      { status: 500 }
    );
  }
}
