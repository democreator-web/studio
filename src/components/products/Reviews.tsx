'use client';

import { useState, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useCollection,
  useUser,
  useFirestore,
  useMemoFirebase,
  useAuth,
} from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { addReview } from '@/lib/reviews';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { formatDistanceToNow } from 'date-fns';

const reviewSchema = z.object({
  comment: z.string().min(10, 'Comment must be at least 10 characters.'),
  rating: z.number().min(1, 'Please select a rating').max(5),
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

type Review = {
  id: string;
  userId: string;
  productId: string;
  rating: number;
  comment: string;
  timestamp: {
    seconds: number;
    nanoseconds: number;
  } | null;
};

export function Reviews({ productId }: { productId: string }) {
  const firestore = useFirestore();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [user, isUserLoading, auth]);

  const reviewsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(
            collection(firestore, `products/${productId}/reviews`),
            orderBy('timestamp', 'desc')
          )
        : null,
    [firestore, productId]
  );

  const { data: reviews, isLoading } = useCollection<Review>(reviewsQuery);

  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      comment: '',
      rating: 0,
    },
  });

  const {
    handleSubmit,
    control,
    reset,
    watch,
    formState: { isSubmitting },
  } = form;
  const rating = watch('rating');

  const onSubmit: SubmitHandler<ReviewFormValues> = async (data) => {
    if (!user || !firestore) return;

    await addReview(firestore, {
      ...data,
      productId: productId,
      userId: user.uid,
    });
    reset();
  };

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-headline font-bold mb-6">
        Reviews & Comments
      </h2>

      <div className="mb-8">
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Rating</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={cn(
                            'h-6 w-6 cursor-pointer transition-colors',
                            star <= rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-muted-foreground hover:text-yellow-300'
                          )}
                          onClick={() => field.onChange(star)}
                        />
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={control}
              name="comment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Comment</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Share your thoughts on this product..."
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isSubmitting || isUserLoading}>
              {isSubmitting ? 'Submitting...' : 'Submit Review'}
            </Button>
          </form>
        </Form>
      </div>

      <div className="space-y-6">
        {isLoading && <p>Loading reviews...</p>}
        {!isLoading && reviews?.length === 0 && (
          <p className="text-muted-foreground">
            No reviews yet. Be the first to share your thoughts!
          </p>
        )}
        {reviews &&
          reviews.map((review) => (
            <div key={review.id} className="border-b pb-6">
              <div className="flex items-center mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'h-5 w-5',
                        i < review.rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-muted-foreground'
                      )}
                    />
                  ))}
                </div>
                {review.timestamp && (
                  <p className="ml-4 text-sm text-muted-foreground">
                    {formatDistanceToNow(
                      new Date(review.timestamp.seconds * 1000),
                      { addSuffix: true }
                    )}
                  </p>
                )}
              </div>
              <p className="text-foreground/90">{review.comment}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
