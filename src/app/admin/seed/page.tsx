'use client';

import { useState } from 'react';
import { useFirestore, useUser, useAuth } from '@/firebase';
import { collection, doc, writeBatch } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { productsToSeed } from '@/lib/seed-data';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SeedPage() {
  const firestore = useFirestore();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSeed = async () => {
    if (!firestore) {
      setError('Firestore is not available.');
      return;
    }
    if (!user) {
        setError('You must be signed in to seed data. Please wait a moment for anonymous sign-in to complete and try again.');
        if (auth) {
            initiateAnonymousSignIn(auth);
        }
        return;
    }

    setIsLoading(true);
    setError(null);
    setIsDone(false);

    try {
      const batch = writeBatch(firestore);
      const productsCollection = collection(firestore, 'products');

      productsToSeed.forEach((product) => {
        const docRef = doc(productsCollection, product.id);
        batch.set(docRef, product);
      });

      await batch.commit();
      setIsDone(true);
    } catch (e: any) {
      console.error('Error seeding data:', e);
      setError(e.message || 'An unknown error occurred during seeding.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Seed Database</CardTitle>
          <CardDescription>
            Click the button below to add the initial product data to your
            Firestore database. This is a one-time operation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <Button
              onClick={handleSeed}
              disabled={isLoading || isDone || isUserLoading}
            >
              {isUserLoading
                ? 'Authenticating...'
                : isLoading
                ? 'Seeding...'
                : isDone
                ? 'Data Seeded Successfully!'
                : 'Seed Product Data'}
            </Button>
            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
            {isDone && (
              <p className="text-sm text-green-600">
                Success! Your product has been added to the database.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
