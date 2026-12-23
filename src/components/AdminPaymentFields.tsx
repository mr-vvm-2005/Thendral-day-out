'use client';

import React from 'react';
import { PaymentMethod, PaymentStatus } from '@/lib/types';

export interface PaymentFormValues {
  amount: string;
  advanceAmount: string;
  paidAmount: string;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  paymentReference: string;
  notes: string;
}

interface AdminPaymentFieldsProps {
  values: PaymentFormValues;
  onChange: (next: PaymentFormValues) => void;
  allowFailedStatus?: boolean;
}

export function parseAmountValue(raw: string): number {
  const num = Number(raw);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.round(num);
}

export function derivePaymentStatus(total: number, paid: number, current: PaymentStatus): PaymentStatus {
  if (current === 'FAILED' && paid === 0) return 'FAILED';
  if (paid >= total && total > 0) return 'PAID';
  if (paid > 0) return 'PARTIAL';
  return 'PENDING';
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: '8px',
  border: '1.5px solid rgba(7, 59, 58, 0.16)',
  fontSize: '0.9rem',
  backgroundColor: '#ffffff',
  color: '#102B2A',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.82rem',
  fontWeight: 700,
  marginBottom: '4px',
};

export default function AdminPaymentFields({
  values,
  onChange,
  allowFailedStatus = false,
}: AdminPaymentFieldsProps) {
  const total = parseAmountValue(values.amount);
  const advance = parseAmountValue(values.advanceAmount);
  const paid = parseAmountValue(values.paidAmount);
  const balanceDue = Math.max(0, total - paid);

  const handleTotalChange = (nextRaw: string) => {
    const nextTotal = parseAmountValue(nextRaw);
    const shouldSyncPaid = values.paymentStatus === 'PAID' && paid === total;
    const nextPaidRaw = shouldSyncPaid ? nextRaw : values.paidAmount;
    const nextPaid = parseAmountValue(nextPaidRaw);
    onChange({
      ...values,
      amount: nextRaw,
      paidAmount: nextPaidRaw,
      paymentStatus: derivePaymentStatus(nextTotal, nextPaid, values.paymentStatus),
    });
  };

  const handleAdvanceChange = (nextRaw: string) => {
    const nextAdvance = parseAmountValue(nextRaw);
    const shouldSyncPaid = values.paymentStatus === 'PARTIAL' || paid === advance;
    const nextPaidRaw = shouldSyncPaid ? nextRaw : values.paidAmount;
    const nextPaid = parseAmountValue(nextPaidRaw);
    onChange({
      ...values,
      advanceAmount: nextRaw,
      paidAmount: nextPaidRaw,
      paymentStatus: derivePaymentStatus(total, nextPaid, values.paymentStatus),
    });
  };

  const handlePaidChange = (nextRaw: string) => {
    const nextPaid = parseAmountValue(nextRaw);
    onChange({
      ...values,
      paidAmount: nextRaw,
      paymentStatus: derivePaymentStatus(total, nextPaid, values.paymentStatus),
    });
  };

  const handleStatusChange = (nextStatus: PaymentStatus) => {
    let nextPaidRaw = values.paidAmount;
    if (nextStatus === 'PAID') {
      nextPaidRaw = String(total);
    } else if (nextStatus === 'PENDING' || nextStatus === 'FAILED') {
      nextPaidRaw = '0';
    } else if (nextStatus === 'PARTIAL' && (paid === 0 || paid >= total)) {
      nextPaidRaw = advance > 0 ? String(advance) : String(paid);
    }
    onChange({
      ...values,
      paymentStatus: nextStatus,
      paidAmount: nextPaidRaw,
    });
  };

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
        <div>
          <label style={labelStyle}>Total Amount (₹) *</label>
          <input
            type="number"
            min={0}
            step={1}
            required
            placeholder="3000"
            value={values.amount}
            onChange={(e) => handleTotalChange(e.target.value)}
            style={{ ...inputStyle, fontWeight: 700 }}
          />
        </div>

        <div>
          <label style={labelStyle}>Payment Status</label>
          <select
            value={values.paymentStatus}
            onChange={(e) => handleStatusChange(e.target.value as PaymentStatus)}
            style={inputStyle}
          >
            <option value="PAID">PAID (Full)</option>
            <option value="PARTIAL">PARTIAL (Advance)</option>
            <option value="PENDING">PENDING</option>
            {allowFailedStatus && <option value="FAILED">FAILED</option>}
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '10px' }}>
        <div>
          <label style={labelStyle}>Advance Amount (₹)</label>
          <input
            type="number"
            min={0}
            step={1}
            placeholder="0"
            value={values.advanceAmount}
            onChange={(e) => handleAdvanceChange(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Paid Amount (₹) *</label>
          <input
            type="number"
            min={0}
            step={1}
            required
            placeholder="3000"
            value={values.paidAmount}
            onChange={(e) => handlePaidChange(e.target.value)}
            style={{ ...inputStyle, fontWeight: 700, color: 'var(--accent-green-dark)' }}
          />
        </div>
      </div>

      {/* Quick amount helper buttons & live balance */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        padding: '10px 12px',
        borderRadius: '10px',
        backgroundColor: balanceDue === 0 ? '#E7F7F2' : '#FDF4E4',
        border: `1px solid ${balanceDue === 0 ? 'rgba(13,122,95,0.28)' : 'rgba(181,115,27,0.3)'}`,
        marginBottom: '14px',
        fontSize: '0.8rem',
      }}>
        <div style={{ fontWeight: 700, color: balanceDue === 0 ? '#065f46' : '#92400e' }}>
          Balance Due: {balanceDue === 0 ? '₹0 (Settled)' : `₹${balanceDue.toLocaleString()}`}
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...values,
                paidAmount: String(total),
                paymentStatus: total > 0 ? 'PAID' : 'PENDING',
              })
            }
            style={{
              padding: '3px 8px',
              borderRadius: '6px',
              backgroundColor: '#dcfce7',
              color: '#15803d',
              fontWeight: 700,
              fontSize: '0.74rem',
            }}
          >
            Full (₹{total.toLocaleString()})
          </button>
          {advance > 0 && (
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...values,
                  paidAmount: String(advance),
                  paymentStatus: derivePaymentStatus(total, advance, values.paymentStatus),
                })
              }
              style={{
                padding: '3px 8px',
                borderRadius: '6px',
                backgroundColor: '#E8F5F5',
                color: '#087E83',
                fontWeight: 700,
                fontSize: '0.74rem',
              }}
            >
              = Advance (₹{advance.toLocaleString()})
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              onChange({
                ...values,
                paidAmount: '0',
                paymentStatus: 'PENDING',
              })
            }
            style={{
              padding: '3px 8px',
              borderRadius: '6px',
              backgroundColor: '#f1f5f9',
              color: '#475569',
              fontWeight: 700,
              fontSize: '0.74rem',
            }}
          >
            ₹0
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
        <div>
          <label style={labelStyle}>Payment Method</label>
          <select
            value={values.paymentMethod}
            onChange={(e) => onChange({ ...values, paymentMethod: e.target.value as PaymentMethod })}
            style={inputStyle}
          >
            <option value="UPI">UPI</option>
            <option value="CASH">CASH</option>
            <option value="BANK_TRANSFER">BANK TRANSFER</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Payment Reference</label>
          <input
            type="text"
            placeholder="e.g. UPI/261029/7741"
            value={values.paymentReference}
            onChange={(e) => onChange({ ...values, paymentReference: e.target.value })}
            style={inputStyle}
          />
        </div>
      </div>

      <div style={{ marginBottom: '14px' }}>
        <label style={labelStyle}>Booking Notes (Optional)</label>
        <input
          type="text"
          placeholder="e.g. Birthday celebration, advance received by cash..."
          value={values.notes}
          onChange={(e) => onChange({ ...values, notes: e.target.value })}
          style={inputStyle}
        />
      </div>
    </>
  );
}
