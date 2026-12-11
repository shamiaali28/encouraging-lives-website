'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { sendCallbackRequest } from '@/actions/email.actions';
import { Icon } from '@/components/blocks/icons';
import { cn } from '@/lib/utils';
import { brandContent, formContent, whenOptions, whoOptions } from '../content';
import {
  callbackSchema,
  type CallbackInput,
  type CallbackValues,
} from '../schemas';

type Status = 'idle' | 'preview' | 'sent' | 'failed';

const defaultValues: CallbackInput = {
  who: 'me',
  name: '',
  phone: '',
  when: 'morning',
  website: '',
};

/** Sends the request. On the GitHub Pages preview the action is a stand-in that answers "preview". */
const submitRequest = async (values: CallbackValues): Promise<Status> => {
  const result = await sendCallbackRequest(values);
  if (result.success) return 'sent';
  return result.error === 'preview' ? 'preview' : 'failed';
};

export const CallbackForm = () => {
  const [status, setStatus] = useState<Status>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CallbackInput, unknown, CallbackValues>({
    resolver: zodResolver(callbackSchema),
    defaultValues,
  });

  const onSubmit = async (values: CallbackValues) => {
    const next = await submitRequest(values);
    setStatus(next);
    if (next === 'sent') reset(defaultValues);
  };

  const note = {
    idle: (
      <>
        {formContent.orCall} <b>{formContent.phone}</b>
      </>
    ),
    preview: (
      <>
        {formContent.previewBefore} <b>{formContent.phone}</b>.
      </>
    ),
    sent: <>{formContent.sent}</>,
    failed: (
      <>
        {formContent.failedBefore} <b>{formContent.phone}</b>.
      </>
    ),
  }[status];

  return (
    <form className="form reveal" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="fhead">
        <Image src={brandContent.mark} alt="" />
        <div>
          <h3>{formContent.title}</h3>
          <p>{formContent.sub}</p>
        </div>
      </div>

      <fieldset>
        <legend>{formContent.whoLegend}</legend>
        <div className="opts">
          {whoOptions.map((option) => (
            <label key={option.value}>
              <input type="radio" value={option.value} {...register('who')} />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="row2">
        <div className="field">
          <input
            id="cb-name"
            type="text"
            placeholder=" "
            autoComplete="given-name"
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'cb-name-err' : undefined}
            {...register('name')}
          />
          <label htmlFor="cb-name">{formContent.nameLabel}</label>
          {errors.name && (
            <span className="err" id="cb-name-err" role="alert">
              {errors.name.message}
            </span>
          )}
        </div>
        <div className="field">
          <input
            id="cb-phone"
            type="tel"
            placeholder=" "
            autoComplete="tel"
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={errors.phone ? 'cb-phone-err' : undefined}
            {...register('phone')}
          />
          <label htmlFor="cb-phone">{formContent.phoneLabel}</label>
          {errors.phone && (
            <span className="err" id="cb-phone-err" role="alert">
              {errors.phone.message}
            </span>
          )}
        </div>
      </div>

      <fieldset>
        <legend>{formContent.whenLegend}</legend>
        <div className="opts">
          {whenOptions.map((option) => (
            <label key={option.value}>
              <input type="radio" value={option.value} {...register('when')} />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="hp" aria-hidden="true">
        <label htmlFor="cb-website">{formContent.honeypotLabel}</label>
        <input
          id="cb-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <button type="submit" disabled={isSubmitting}>
        <Icon name="phone" size={18} strokeWidth={2.2} />
        <span>{isSubmitting ? formContent.sending : formContent.submit}</span>
      </button>
      <p className={cn('or')} role="status">
        {note}
      </p>
    </form>
  );
};
