# 8. Booking and payment architecture

One booking engine, two specialized workflows.

## Hotel booking

1. Customer selects a hotel.
2. Chooses a room type and dates.
3. System checks availability and price.
4. System creates a temporary reservation hold.
5. Customer pays a deposit or the full amount.
6. Payment is verified and the booking is confirmed.
7. The hotel receives a notification.

## Clinic booking

1. Customer selects a clinic or hospital.
2. Chooses a department, doctor, or service.
3. Views available appointment times.
4. Selects an appointment slot.
5. System reserves the slot.
6. Customer confirms the booking and pays if the service requires payment.
7. The clinic receives an appointment notification.

## M-Pesa

Integrate M-Pesa through the official Daraja API.

```mermaid
flowchart TD
  A["Customer clicks Pay"] --> B["Backend creates a payment record"]
  B --> C["M-Pesa STK Push"]
  C --> D["Customer enters PIN"]
  D --> E["M-Pesa sends a callback"]
  E --> F["Backend verifies the callback"]
  F --> G["Payment status = SUCCESS"]
  G --> H["Booking confirmed"]
```

Production rules:

- Never trust a payment success message from the frontend.
- Verify callbacks on the backend.
- Use unique transaction references.
- Make payment processing idempotent.
- Maintain a payment ledger.
- Support refunds and payment reconciliation.
- Do not store customers' M-Pesa PINs.

Do not assume every clinic accepts SHA, or that every service is covered. Verify facility empanelment and applicable coverage before showing insurance as a payment option.
