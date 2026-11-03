Kelly's Golf Tours

Website Overview

Kelly's Golf Tours is a golf tourism website designed to showcase golf experiences, provide information about golf courses and organise golf events. The website gives visitors access to golf booking information, event details and annual membership registration.

One of its main features is Year's Games 2027, an annual golf event programme featuring 12 scheduled golf outings throughout the year.

The website combines a user-friendly interface with online registration and payment services. Golfers can explore available events, register individually or as part of a group, and make payments online.

Website: https://www.kellysgolftours.com.

Golf Booking Page: https://www.kellysgolftours.com/golf-courses-booking-page.

Main Features

Golf course information and booking enquiries.

Annual golf event programme.

Online golf event registration.

Group bookings for up to 12 golfers.

Golfer and organiser information collection.

Annual membership registration.

Technology Stack

The website uses several web technologies and cloud-based services to manage its content, forms, registrations and online payments.
echnology

Netlify Payment Workflow

The customer completes the booking form on the Webador website.

JavaScript collects the organiser's details, golfer names, course selection and membership category.

The form submits the registration details to Formspree.

The website sends the payment information to the Netlify serverless function.

The Netlify function uses the Stripe API to create a Checkout Session.

The customer is redirected to Stripe's secure checkout page.

Stripe processes the payment.

Stripe redirects the customer to the relevant success or cancellation page.

Netlify System Architecture

Customer
   |
   v
Webador Website
   |
   v
HTML / CSS / JavaScript
   |
   +------> Formspree
   |        Registration Records
   |
   v
Netlify Serverless Function
   |
   v
Node.js + Stripe API
   |
   v
Stripe Checkout
   |
   v
Payment Result
   |
   v
Website Success or Cancellation Page










Online payments through Stripe.

Registration handling through Formspree.
