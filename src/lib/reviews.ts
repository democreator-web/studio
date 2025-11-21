
import {
  Firestore,
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

type NewReview = {
  productId: string;
  userId: string;
  rating: number;
  comment: string;
};

export async function addReview(
  firestore: Firestore,
  review: NewReview
): Promise<void> {
  const reviewsCollection = collection(
    firestore,
    `products/${review.productId}/reviews`
  );

  addDoc(reviewsCollection, {
    ...review,
    timestamp: serverTimestamp(),
  }).catch((error) => {
    errorEmitter.emit(
      'permission-error',
      new FirestorePermissionError({
        path: reviewsCollection.path,
        operation: 'create',
        requestResourceData: review,
      })
    );
  });
}
