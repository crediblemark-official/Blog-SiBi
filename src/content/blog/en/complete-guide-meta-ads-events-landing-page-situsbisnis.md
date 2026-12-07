---
title: "Complete Guide to Meta Ads Events in SitusBisnis Landing Page Builder"
date: 2026-12-07
updatedDate: 2026-12-07
lang: "en"
translationOf: "panduan-event-meta-ads-landing-page-situsbisnis.md"
categories: ["Tutorial", "Sales Funnels"]
tags: ["meta-ads", "meta-pixel", "conversions-api", "landing-page", "tracking", "tutorial"]
description: "A two-way reference mapping every SitusBisnis Landing Page block to its Meta Ads (Pixel & CAPI) event, and showing which blocks trigger each automatic event."
image: "/images/posts/strategic-guide-cover.svg"
author: "Zain Afton Jalaluddin"
keyTakeaway: "SitusBisnis Landing Page Builder automatically fires 7 standard Meta Ads events to both Meta Pixel and Conversions API (CAPI) with synchronized eventID deduplication: PageView and ViewContent on page load, InitiateCheckout when product CTAs are clicked, Contact when a non-product CTA routes to WhatsApp, Lead when a Lead Magnet form is submitted or WhatsApp checkout is selected, AddPaymentInfo when a checkout form is submitted, and Purchase once the order reaches PAID or DP_PAID status. Using this bidirectional mapping between Landing Page blocks and Meta Ads event names lets you configure ad campaign objectives and conversion optimization accurately without manual pixel scripts."
faqs:
  - question: "Which Meta Ads event fires when a visitor submits the Lead Magnet (Lead Capture) block?"
    answer: "The Lead Capture / Lead Magnet block fires the standard Lead event to Meta Pixel and Conversions API along with hashed user data such as email, phone number, and name."
  - question: "Why do product blocks like Digital Product, Event, or Checkout CTA fire InitiateCheckout instead of Purchase?"
    answer: "Clicking a product block CTA opens the checkout flow, so it records InitiateCheckout. The Purchase event only fires after payment is confirmed as PAID or DP_PAID on the order receipt page."
  - question: "When does the Contact event fire on a Landing Page?"
    answer: "Contact fires when a visitor clicks a CTA button on a Landing Page that is not attached to a product and routes directly to the seller's WhatsApp number."
  - question: "Are Meta Pixel and Conversions API (CAPI) events deduplicated in SitusBisnis?"
    answer: "Yes. SitusBisnis sends a synchronized eventID between browser-side Meta Pixel (trackSingle) and server-side Conversions API so Meta deduplicates events automatically."
---

When running Meta Ads (Facebook & Instagram Ads) to a **SitusBisnis** Landing Page, you do not need to manually embed pixel snippets on every button. SitusBisnis automatically dispatches **7 standard Meta Ads events** to both **Meta Pixel (`fbq`)** and **Conversions API (CAPI)** with `eventID` deduplication.

The 7 automatic events are:

`PageView` · `ViewContent` · `InitiateCheckout` · `Contact` · `Lead` · `AddPaymentInfo` · `Purchase`

To make sure you pick the right optimization event in Meta Ads Manager—whether you are using a **Lead Magnet** block or a **Product** block—this guide provides a bidirectional reference: **by Meta Ads event name** and **by Landing Page block**.

---

## 1. Landing Page Event Funnel Flow

```mermaid
graph TD
  A["Visitor Opens Landing Page"] --> B["PageView (Always Fired)"]
  A --> C["ViewContent (If LP Is Attached to a Product)"]
  C --> D["Clicks Product CTA / Sponsored Ad"] --> E["InitiateCheckout"]
  A --> F["Submits Lead Magnet Form"] --> G["Lead"]
  A --> H["Clicks CTA to WhatsApp (No Product Attached)"] --> I["Contact"]
  E --> J["Submits Checkout Form (Gateway/Free)"] --> K["AddPaymentInfo"]
  E --> L["Chooses Checkout via WhatsApp"] --> G
  K --> M["Payment Confirmed (PAID / DP_PAID)"] --> N["Purchase"]
```

---

## 2. Meta Ads Events & Which Blocks/Actions Trigger Them

Use this table when looking at the automatic event list in your **Tracking / Pixel Settings** and checking **which blocks or actions trigger each event**.

| Meta Ads Event Name | When It Fires | Triggering Blocks / Actions in SitusBisnis | Key Payload Sent |
| :--- | :--- | :--- | :--- |
| **`PageView`** | Automatically whenever a Landing Page finishes loading. | All Landing Pages (as well as Storefront and Product pages). | `lp_id` (Landing Page ID). |
| **`ViewContent`** | Automatically on Landing Page load **when** the page is attached to a product. | Any Landing Page linked to a product (Digital, Course Video, Event, Appointment, Bundle, Physical, Simple Page). | `lp_id`, `value` (product price), `currency: IDR`, `content_name`, `content_ids`. |
| **`InitiateCheckout`** | When a visitor clicks a CTA button that opens the product checkout modal, or clicks a sponsored ad product. | **Hero** (if attached to a product), **Digital Product**, **Course Video**, **Event Product**, **Appointment**, **Support & Tip Jar**, **Bundle Product**, **Physical Product**, **Simple Product**, **Checkout CTA**, and **Custom HTML** (`sibi-open-checkout`). | `lp_id`, `value`, `currency: IDR`, `content_name`, `content_ids`, `contents`. |
| **`Contact`** | When a visitor clicks a CTA button on a Landing Page with **no attached product** and seller WhatsApp is configured (opens `wa.me`). | CTA blocks (such as **Hero**, **Checkout CTA**, **Custom HTML**) on a non-product LP that routes directly to seller WhatsApp. | `lp_id`, `content_name` (`WhatsApp: LP Title`), `content_type: contact`. |
| **`Lead`** | When a visitor submits a Lead Capture form **or** chooses Checkout via WhatsApp. | 1. **Lead Capture / Lead Magnet Block (`lead_capture`)**<br>2. **Checkout via WhatsApp** inside the Checkout Modal / **Inline Checkout Block (`inline_checkout`)**. | `value` (`0` for Lead Magnet, order total for WhatsApp Checkout), `currency: IDR`, `content_name`, plus hashed `email`, `phone`, `first_name`, `last_name`, `country: id`. |
| **`AddPaymentInfo`** | When a visitor submits the checkout form to proceed to payment (or claims a free product). | **Inline Checkout Block (`inline_checkout`)** and **Checkout Modal** upon submitting payment to the gateway or free claim. | `lp_id`, `value` (total payable), `currency: IDR`, `content_ids`, `payment_type`, plus hashed buyer & shipping details (for physical items). |
| **`Purchase`** | After an order reaches **`PAID`** or **`DP_PAID`** status on the order receipt page. | **Order Receipt Page** after successful payment (guarded against refresh duplicates per `order.id` and synced with server CAPI using `event_id: capi_<order_id>`). | `lp_id`, `event_id`, `value` (`total_amount`), `currency: IDR`, `order_id`, `payment_type`, `content_ids`, and hashed buyer data. |

---

## 3. Landing Page Blocks & Their Meta Ads Events

Use this table while building your page in the **Landing Page Builder** to see **which Meta Ads event each block uses**.

### A. Forms & Direct Checkout Blocks

| Builder Block | Primary Purpose | Meta Ads Event Used |
| :--- | :--- | :--- |
| **[26/30] Lead Capture / Lead Magnet** | Collects name, email, and WhatsApp number in exchange for a free resource/link. | **`Lead`** (fires upon form submission). |
| **[28/30] Inline Checkout (`inline_checkout`)** | Embeds the full checkout form directly inside the landing page. | **`AddPaymentInfo`** (on gateway/free submit) or **`Lead`** (on WhatsApp checkout), then **`Purchase`** when paid. |
| **[29/30] Checkout CTA (`checkout_cta`)** | Closing summary box with pricing and final call-to-action button. | **`InitiateCheckout`** (if linked to a product) or **`Contact`** (if unlinked and routing to WhatsApp). |

### B. Product Offer Blocks (Checkout CTA Triggers)

When your Landing Page is attached to a product, clicking the CTA button on any of these blocks triggers **`InitiateCheckout`**:

| Builder Block | Event on Page Load | Event on CTA Click |
| :--- | :--- | :--- |
| **[17/30] Digital Product (Instant Download)** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[18/30] Online Course & Video Series** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[19/30] Event & Webinar Tickets** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[20/30] Appointment / 1-on-1 Consultation** | `PageView` + `ViewContent` | **`InitiateCheckout`** (carries selected date/slot) |
| **[21/30] Support & Tip Jar** | `PageView` + `ViewContent` | **`InitiateCheckout`** (carries selected amount) |
| **[22/30] Bundle Product** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[23/30] Physical Product & Shipping** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[27/30] Simple Product Page** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[1/30] Hero Section** | `PageView` (+ `ViewContent` if product attached) | **`InitiateCheckout`** (if product attached) or **`Contact`** (if unlinked & WhatsApp configured) |
| **[16/30] Custom HTML / Script** | `PageView` (+ `ViewContent` if product attached) | **`InitiateCheckout`** / **`Contact`** (when dispatching `sibi-open-checkout`) |

> **Note:** Blocks that redirect directly to an external URL (such as **Standalone Link Button `[13/30]`** or **Affiliate Recommendation `[24/30]`** pointing to an external link) navigate visitors straight to that URL without opening the internal checkout modal.

### C. Content, Storytelling & Social Proof Blocks

These blocks build context and trust before a visitor clicks a CTA or submits a form:

- **[2/30] Text**, **[3/30] Image**, **[4/30] Image Slider**, **[5/30] Features Grid**, **[6/30] Story**, **[7/30] Deliverables Checklist**, **[8/30] Countdown Timer**, **[9/30] Video Embed**, **[10/30] Testimonials (Social Proof)**, **[11/30] FAQ**, **[12/30] Read More**, **[14/30] Social Connect**, **[15/30] External Embed**, and **[30/30] Divider**.

They do not fire separate click events; their engagement is covered by **`PageView`** and **`ViewContent`** on page load.

---

## 4. Practical Tips for Choosing Events in Meta Ads Manager

1. **Lead Magnet / List-Building Campaigns:**
   Use the **Lead Capture / Lead Magnet (`[26/30]`)** block and optimize your Ad Set for the **`Lead`** conversion event.
2. **Direct Product Sales Campaigns:**
   Optimize for **`Purchase`** so Meta targets buyers who complete payment. If daily `Purchase` volume is still low early on, you can test **`InitiateCheckout`** or **`AddPaymentInfo`** to gather initial signal.
3. **WhatsApp Consultation / Manual Closing Campaigns:**
   If your non-product LP CTA opens WhatsApp directly, optimize for **`Contact`**. If you use the product checkout flow with *Checkout via WhatsApp*, the recorded event is **`Lead`**.
4. **Per-Landing-Page Pixel Override:**
   In each Landing Page's settings, you can inherit your store's global Pixel or set a **dedicated Pixel ID per Landing Page** to keep campaign data cleanly separated.
