import { useState } from 'react';
import close from '../assets/icons/close.svg';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { bookingSchema, type BookingFormData } from './bookingSchema';
import { createOrder } from '../api';

export function BookingForm() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit: SubmitHandler<BookingFormData> = async (data) => {
    if (!slug) {
      return;
    }

    try {
      setIsSubmitting(true);
      setServerError(null);

      await createOrder({
        questSlug: slug,
        name: data.name,
        phone: data.phone,
        participants: data.participants,
        agreement: data.agreement,
      });

      navigate(-1);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-120 bg-[#121212] p-8 text-white">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold">Leave an application</h2>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="right-6 top-6 transition-opacity hover:opacity-70"
          >
            <img src={close} alt="CloseIcon" />
          </button>
        </div>

        {serverError && (
          <div className="mb-4 rounded border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-400">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div>
            <label className="mb-2 block text-sm font-light">Your name</label>
            <input
              type="text"
              placeholder="Name"
              {...register('name')}
              className="w-full rounded-md border border-white bg-transparent px-4 py-3 transition-colors focus:border-gray-500 focus:outline-none"
            />
            <p className="mt-1 text-xs text-red-500">{errors.name?.message}</p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-light">Your phone</label>
            <input
              type="tel"
              placeholder="Phone"
              {...register('phone')}
              className="w-full rounded-md border border-white bg-transparent px-4 py-3 transition-colors focus:border-gray-500 focus:outline-none"
            />
            <p className="mt-1 text-xs text-red-500">{errors.phone?.message}</p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-light">
              Number of participants
            </label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="Кількість учасників"
              {...register('participants', {
                setValueAs: (value) => (value === '' ? undefined : Number(value)),
                onChange: (event) => {
                  event.target.value = event.target.value.replace(/\D/g, '');
                },
              })}
              className="w-full rounded-md border border-white bg-transparent px-4 py-3 transition-colors focus:border-gray-500 focus:outline-none"
            />
            <p className="mt-1 text-xs text-red-500">
              {errors.participants?.message}
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mx-auto block cursor-pointer rounded-full bg-[#b0b0b0] px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#161616] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? 'Sending...' : 'Send an application'}
          </button>

          <div className="flex items-start gap-3 pt-2">
            <input
              type="checkbox"
              id="agreement"
              {...register('agreement')}
              className="mt-1 accent-[#FF7A00]"
            />
            <div>
              <label
                htmlFor="agreement"
                className="text-xs font-light leading-normal"
              >
                I agree with{' '}
                <a
                  href="#"
                  className="underline transition-colors hover:text-white"
                >
                  the rules for processing personal data
                </a>{' '}
                and the user agreement
              </label>

              <p className="mt-1 text-xs text-red-500">
                {errors.agreement?.message}
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}