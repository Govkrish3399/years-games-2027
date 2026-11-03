⛳ Kelly's Golf Tours
Bringing Golfers Together Through Great Courses and Memorable Experiences

**Kelly's Golf Tours** is a golf tourism and events website created to make discovering golf opportunities, organising golf outings and managing group bookings easier.

The website brings golfers together through organised events, carefully selected golf courses and membership opportunities. It provides a central place where visitors can explore golf information, find upcoming events, register for outings and arrange payments online.

🌐 **Visit the website:** [www.kellysgolftours.com](https://www.kellysgolftours.com)

 🌟 1. The Purpose of the Website

Kelly's Golf Tours aims to make golf more accessible, organised and enjoyable.

Organising golf outings for individuals and groups can involve a lot of communication, collecting player information, coordinating bookings and managing payments. The website brings these activities together in one convenient place.

It helps golfers to:

- Discover golf courses and available golf opportunities.
- View the annual golf event programme.
- Register for golf outings.
- Arrange bookings for groups of up to 12 golfers.
- Register for annual membership.
- Make payments online.
- Provide organiser and golfer details through dedicated forms.

For the organiser, the website provides a more structured way to collect registrations and manage the information needed for each event.

## 🏌️ 2. Year's Games 2027 – Annual Golf Programme

One of the main attractions of Kelly's Golf Tours is **Year's Games 2027**.

The programme features 12 golf outings throughout the year, giving members and non-members opportunities to enjoy different courses and meet other golfers.

### 2027 Golf Calendar

| Date | Golf Course |
|---|---|
| 15 January | Roda |
| 12 February | Lo Romero |
| 12 March | Serena |
| 15 April | Las Ramblas |
| 14 May | Alenda |
| 11 June | Font de Llop |
| 22 July | Las Colinas |
| 12 August | Alicante |
| 10 September | La Marquesa |
| 15 October | El Plantio |
| 12 November | Altorreal |
| 10 December | Villamartin |

The programme offers a structured calendar of golf events, allowing participants to plan ahead and book their places.

## 💶 3. Golf Booking and Membership

The website includes dedicated registration forms for golf outings and annual membership.

### Golf Booking Prices

| Booking Category | Price per golfer |
|---|---:|
| Member | €75 |
| Non-member | €85 |

Golfers can book individually or as part of a group of up to 12 players.

The organiser completes one booking for the group and supplies the required golfer details. Each booking must use one membership category for the entire group; mixed member and non-member groups are not supported.

### Annual Membership

Annual membership costs **€20 per person** and can be purchased for groups of up to 12 people.

Membership registration allows the organiser to submit the details of everyone joining.

### Booking Form Features

The booking forms are designed to make registration straightforward.

They allow customers to:

- Enter the organiser's name and contact details.
- Select the number of golfers.
- Add individual golfer names.
- Choose a golf course and event date.
- Select the appropriate membership category.
- View the calculated booking total.
- Submit registration details.
- Continue to secure online payment.

The forms use JavaScript to update golfer fields and calculate the total price automatically, reducing manual calculations and helping customers understand the cost before proceeding.

## 💳 4. Online Payments

Kelly's Golf Tours uses **Stripe** to handle online payments.

Stripe provides a secure checkout experience and supports both one-time golf booking payments and recurring annual membership subscriptions.

The payment structure is:

| Payment | Price | Type |
|---|---:|---|
| Member golf booking | €75 per golfer | One-time |
| Non-member golf booking | €85 per golfer | One-time |
| Annual membership | €20 per person | Recurring |

The current simplified booking process uses Stripe Payment Links. Customers submit their registration details through the website and are then redirected to the relevant Stripe checkout page.

The website administrator can review submitted registrations through Formspree and check successful payments through the Stripe Dashboard.

## ⚙️ 5. Technology Behind the Website

The website combines several technologies and online services. Each plays a different role in delivering the booking and membership experience.

| Technology | What it does |
|---|---|
| **Webador** | Builds and publishes the main website. |
| **HTML** | Creates the structure of the website's forms and content. |
| **CSS** | Controls the appearance, layout, colours and styling. |
| **JavaScript** | Makes the forms interactive and calculates booking prices. |
| **Formspree** | Collects and records registration information. |
| **Stripe** | Handles secure online payments. |
| **Netlify** | Provides hosting for the earlier serverless payment implementation. |
| **Node.js** | Runs the JavaScript code used by the Netlify function. |
| **GitHub** | Stores the project code and records development changes. |

### How the Technologies Work Together

**Webador – The Website**

Webador provides the main platform where visitors access Kelly's Golf Tours. It hosts the website pages and allows custom booking forms to be added.

**HTML, CSS and JavaScript – The Interactive Forms**

These technologies provide the booking experience. HTML builds the forms, CSS makes them easy to use, and JavaScript manages golfer information, group sizes and automatic price calculations.

**Formspree – Registration Management**

Formspree receives the information customers submit through the booking and membership forms. This gives the organiser access to registration details without needing to build a separate database server.

**Stripe – Payment Processing**

Stripe handles customer payments through secure checkout pages. It supports the different golf booking prices and recurring membership payments.

**GitHub – Project Development**

GitHub stores the project's source code and documentation. It also provides version control, making it easier to track changes and maintain the project.

**Netlify – Backend Payment Services**

Netlify was used in an earlier version of the system to host a serverless function. This function connected the booking form directly to Stripe and created checkout sessions dynamically.

🔄 6. How a Booking Works

The current simplified booking process follows these steps:

1. **Visit:** The golfer opens the Kelly's Golf Tours website.
2. **Choose:** They select a golf event or annual membership.
3. **Register:** They enter their personal details and, where applicable, the details of other golfers.
4. **Calculate:** JavaScript calculates the total booking cost.
5. **Submit:** Formspree receives and records the registration.
6. **Pay:** The customer proceeds to the appropriate Stripe Payment Link.
7. **Confirm:** The customer completes payment through Stripe.
8. **Review:** The organiser checks the registration in Formspree and verifies the payment in Stripe.

Booking Process Diagram

          GOLFER / CUSTOMER
                  |
                  v
          KELLY'S GOLF TOURS
             (Webador)
                  |
                  v
          BOOKING / MEMBERSHIP
                 FORM
                  |
                  v
             JAVASCRIPT
       Details and Price Calculation
                  |
                  v
              FORMSPREE
          Registration Records
                  |
                  v
               STRIPE
           Secure Checkout
                  |
                  v
          PAYMENT COMPLETED
                  |
                  v
          ORGANISER REVIEWS
       Registration and Payment

🔐 7. Security and Customer Information

Protecting customer information and payment details is important.

The project uses established third-party services to handle registration and payment information.

Key security practices include:

- Stripe secret keys must remain private and must never appear in public website code.
- Sensitive API credentials should be stored in secure environment variables.
- GitHub repositories must not contain private payment credentials.
- Stripe handles sensitive card payment information.
- Registration submissions and successful payments must be checked separately.
- A completed form submission does not automatically mean that payment has been received.

These practices help protect the project and its customers.

 🚀 8. Project Development and Deployment

The project uses GitHub to maintain its code and documentation.

**GitHub Repository:**  
[github.com/Govkrish3399/years-games-2027](https://github.com/Govkrish3399/years-games-2027)

The main website is published through Webador:

[www.kellysgolftours.com](https://www.kellysgolftours.com)

Netlify was also used for the earlier serverless payment implementation. It can connect to GitHub and deploy backend code when updates are published.

The simplified payment system currently uses Formspree and Stripe Payment Links directly, without requiring the Netlify function.

💡 9. Future Improvements

The website can continue to develop as Kelly's Golf Tours grows.

Potential improvements include:

- Automated booking confirmation emails.
- Automatic payment confirmation through Stripe webhooks.
- A central booking management dashboard.
- Better reporting of golfers, events and membership registrations.
- Membership renewal reminders.
- Improved mobile accessibility and usability.
- A central record linking registrations to successful payments.

These enhancements could further reduce administrative work and make the booking experience even more convenient.

🎯 10. The Value of Kelly's Golf Tours

Kelly's Golf Tours is more than an online information page. It provides a central platform for promoting golf experiences, bringing golfers together and organising events. By combining golf course information, event scheduling, group registration, membership and online payments, the website helps simplify the process for both golfers and organisers.




