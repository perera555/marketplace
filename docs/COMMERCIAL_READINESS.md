# Commercial readiness

A product may only be set to `AVAILABLE` (and given a price) when **every** item below is complete.

## Product onboarding checklist

| Check | CINEFLIX | Jyotisha | English Learning | Family History |
| --- | --- | --- | --- | --- |
| Repository, status and owner recorded | ☐ | ☐ | ☐ | ☐ |
| Right to sell/license code and assets confirmed | ☐ | ☐ | ☐ | ☐ |
| Working demo on public HTTPS URL | ☐ | ☐ | ☐ | ☐ |
| Technical and security audit done | ☐ | ☐ | ☐ | ☐ |
| Database/storage/env/install requirements documented | ☐ | ☐ | ☐ | ☐ |
| Screenshots and accurate product copy | ☐ | ☐ | ☐ | ☐ |
| Licence terms + THIRD_PARTY_LICENSES prepared | ☐ | ☐ | ☐ | ☐ |
| Deliverable ZIP or installation workflow ready | ☐ | ☐ | ☐ | ☐ |
| Purchase, download and support tested end-to-end | ☐ | ☐ | ☐ | ☐ |

## Marketplace launch checklist

| Area | Required before taking payment | Status |
| --- | --- | --- |
| Marketplace | HTTPS, responsive pages, catalogue, admin | Catalogue preview only |
| Security | Auth, authorisation, secrets, rate limits, file controls tested | Not started |
| Data | Backup/restore tested; customer data isolation verified | Not started |
| Payments | Provider eligibility (Sri Lanka) confirmed; sandbox + webhooks tested; live mode approved | Not started |
| Licensing | Ownership and third-party obligations reviewed | Not started |
| Delivery | Private downloads, expiry, permissions, notifications tested | Not started |
| Operations | Support contact, refund process, costs, service limits defined | Not started |
| Legal | Terms, Privacy, Refund, Licence Agreement reviewed | Placeholders only |

## Bank transfer (manual payment, current method)

Public site: `/payment` explains the process and shows the owner-approved bank account
(Bank of Ceylon), configured in `src/lib/site.ts` (`bankTransfer`). Account holder name is still to
be added. Any change to these details must be verified with the bank before publishing, and
customers should be told about changes through a trusted channel (payment-redirection fraud risk).

Owner process until Phase F/G automates it:
1. Issue invoice with a unique reference (e.g. `DSM-2026-0001`) and bank details.
2. Match incoming transfer by reference and amount **in the bank account itself** (not a customer screenshot).
3. Confirm to the customer by email, then deliver licence/download/installation.
4. Record invoice number, reference, amount, currency, date received and delivery date.

Later (Phase F/G): `BANK_TRANSFER` payment method in the provider-independent payment interface,
order status `AWAITING_TRANSFER` → `PAID` set only by an admin, with an audit-log entry.

## Open business decisions (owner)

- Payment provider: verify Sri Lankan merchant eligibility, currencies (LKR/USD), settlement and fees.
- Public business contact email for `/contact`.
- Final product descriptions, categories and which offers each product will have.
- Whether this repository should be private (it is currently public).
