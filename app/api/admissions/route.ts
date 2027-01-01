import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { logger } from '@/lib/logger';
import { sendEnquiryMail } from '@/lib/enquiryMail';

/* ── Firebase client init ── */
const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function getDb() {
  const app = getApps().length === 0
    ? initializeApp(firebaseConfig, 'admissions-server')
    : getApps().find(a => a.name === 'admissions-server') ?? initializeApp(firebaseConfig, 'admissions-server');
  return getFirestore(app);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, course, message, source, category, pageUrl, location } = body;
    const resolvedCourse = typeof course === 'string' && course.trim() ? course.trim() : '';
    const resolvedName = typeof name === 'string' ? name.trim() : '';
    const resolvedPhone = typeof phone === 'string' ? phone.trim() : String(phone ?? '').trim();
    const resolvedEmail = typeof email === 'string' && email.trim() ? email.trim() : null;
    const resolvedMessage = typeof message === 'string' && message.trim() ? message.trim() : null;
    const resolvedCategory = typeof category === 'string' && category.trim() ? category.trim() : null;
    const resolvedLocation = typeof location === 'string' && location.trim() ? location.trim() : '';
    const resolvedPageUrl = typeof pageUrl === 'string' && pageUrl.trim() ? pageUrl.trim() : null;
    const resolvedSource =
      typeof source === 'string' && source.trim() ? source.trim() : 'website-contact-form';

    /* ── 1. Validate ── */
    if (!resolvedName || !resolvedPhone) {
      return NextResponse.json(
        { error: 'Name and phone are required.' },
        { status: 400 }
      );
    }
    if (!resolvedCourse) {
      return NextResponse.json(
        { error: 'Please choose what you want to learn.' },
        { status: 400 }
      );
    }
    if (!resolvedLocation) {
      return NextResponse.json(
        { error: 'Please enter your area.' },
        { status: 400 }
      );
    }

    /* ── 2. Email a copy (backup) and save to Firestore → "enquiries" collection ── */
    const mailPromise = sendEnquiryMail({
      kind: 'Enquiry',
      name: resolvedName,
      phone: resolvedPhone,
      email: resolvedEmail,
      course: resolvedCourse,
      location: resolvedLocation,
      message: resolvedMessage,
      source: resolvedSource,
      pageUrl: resolvedPageUrl,
    });

    let docId: string | null = null;
    try {
      const db = getDb();
      const docRef = await addDoc(collection(db, 'enquiries'), {
        name: resolvedName,
        phone: resolvedPhone,
        email: resolvedEmail,
        course: resolvedCourse,
        category: resolvedCategory,
        location: resolvedLocation,
        message: resolvedMessage,
        pageUrl: resolvedPageUrl,
        status: 'new',
        source: resolvedSource,
        submittedAt: serverTimestamp(),
      });
      docId = docRef.id;
      logger.box('ADMISSIONS', `Firestore saved → enquiries/${docRef.id}`);
    } catch (dbErr) {
      logger.error('[Admissions] Firestore save failed:', dbErr);
    }

    const emailed = await mailPromise;
    if (!docId && !emailed) {
      throw new Error('Enquiry was neither saved nor emailed');
    }

    return NextResponse.json({
      success: true,
      firebaseSaved: Boolean(docId),
      emailed,
      docId,
      collection: 'enquiries'
    }, { status: 200 });

  } catch (err) {
    logger.error('[Admissions] Error:', err);
    return NextResponse.json(
      { error: 'Failed to save enquiry. Please try again.' },
      { status: 500 }
    );
  }
}
