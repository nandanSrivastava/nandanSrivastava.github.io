import adminShot from './assets/cinema-admin.webp'
import counterShot from './assets/cinema-counter.webp'
import phoneShot from './assets/cinema-phone.webp'
import ticketShot from './assets/cinema-ticket.webp'
import bill from './assets/servebuddy-bill.webp'
import guest from './assets/servebuddy-guest.webp'
import kitchen from './assets/servebuddy-kitchen.webp'
import reports from './assets/servebuddy-reports.webp'
import tables from './assets/servebuddy-tables.webp'
import clueCards from './assets/shots/clue-cards.webp'
import clueMake from './assets/shots/clue-make.webp'
import clueRoom from './assets/shots/clue-room.webp'
import cureBill from './assets/shots/cure-bill.webp'
import cureBillPhone from './assets/shots/cure-bill-phone.webp'
import cureExpiry from './assets/shots/cure-expiry.webp'
import cureReports from './assets/shots/cure-reports.webp'
import gymEntry from './assets/shots/gym-entry.webp'
import gymHome from './assets/shots/gym-home.webp'
import gymMember from './assets/shots/gym-member.webp'
import gymReminders from './assets/shots/gym-reminders.webp'
import gymRemindersPhone from './assets/shots/gym-reminders-phone.webp'
import schoolChild from './assets/shots/school-child.webp'
import schoolFees from './assets/shots/school-fees.webp'
import schoolMarkPhone from './assets/shots/school-mark-phone.webp'
import schoolMonth from './assets/shots/school-month.webp'
import schoolTimetable from './assets/shots/school-timetable.webp'
import vedaCalendar from './assets/shots/veda-calendar.webp'
import vedaKitchen from './assets/shots/veda-kitchen.webp'
import vedaRooms from './assets/shots/veda-rooms.webp'
import vedaSite from './assets/shots/veda-site.webp'
import vedaSitePhone from './assets/shots/veda-site-phone.webp'

/** The products, in the order of the page. `screens` are pictures of the real software with sample data. */
export const products = [
  {
    id: 'screenwala',
    name: 'Screenwala',
    what: 'Online ticket booking system',
    lights: 'off',
    text: 'A white-label booking platform for cinemas. Customers book and pay online, staff sell and scan tickets, and administrators manage shows, pricing and revenue from one dashboard.',
    screens: [
      { title: 'Online booking system development', text: 'A mobile-friendly booking flow with an interactive seat map. Seats are locked for 8 minutes during checkout, and the database prevents double bookings.', src: phoneShot, tall: true, alt: 'Seat map on a phone, in red for a sample cinema called Gulmohar' },
      { title: 'Payment gateway integration', text: 'Razorpay with verified webhooks. After payment, the customer receives a branded ticket with a QR code by email.', src: ticketShot, tall: true, alt: 'Ticket for a sample cinema called Suraj, with a QR code, date, time and seats' },
      { title: 'Point-of-sale app with QR code scanner', text: 'Staff sell tickets for cash and scan QR codes at the entrance with the phone’s camera.', src: counterShot, tall: true, alt: 'Box office screen for issuing tickets, with a gate scanner tab' },
      { title: 'Admin dashboard development', text: 'Revenue, refunds, schedules and staff accounts, with role-based access control and an audit log.', src: adminShot, alt: 'Admin dashboard with revenue, tickets sold, seat holds and refunds' },
    ],
    facts: [['White-label', 'Separate branding and data for each cinema'], ['Razorpay', 'Payments go to the cinema’s own account'], ['Real-time locking', 'No seat is sold twice'], ['3 platforms', 'Web, Android and iOS from one codebase']],
    stack: 'Next.js, TypeScript, Supabase, Razorpay and Capacitor',
  },
  {
    id: 'servebuddy',
    name: 'ServeBuddy',
    what: 'Restaurant management software',
    lights: 'warm',
    live: 'https://servebuddy.vercel.app',
    text: 'A multi-tenant platform for restaurants in India and Nepal. It connects table ordering, the kitchen, billing, inventory, staff and reports in one web application.',
    screens: [
      { title: 'QR code ordering system', text: 'Guests scan the code on their table and order from their phone, without installing an app. Waiters see the live status of every table.', src: tables, phone: guest, alt: 'Table overview with ready dishes, a guest order waiting for approval and a table asking for the bill', phoneAlt: 'Guest’s phone with the order of table 1 and the status of each dish' },
      { title: 'Kitchen display system', text: 'Every order becomes a ticket with its waiting time and special requests. Each station can have its own screen.', src: kitchen, alt: 'Kitchen display with tickets, waiting times and notes such as less spicy and no onion' },
      { title: 'Point-of-sale and GST billing', text: 'Bills are numbered without gaps, calculated with GST or VAT, split between guests and paid in cash, by UPI or by card.', src: bill, alt: 'Tax invoice with CGST and SGST beside the payment form' },
      { title: 'Sales reports and inventory', text: 'Owners analyse sales, taxes and food cost. Recipes connect the menu to the stock, so each order updates the inventory.', src: reports, alt: 'Sales report with orders, guests, average bill and a chart of sales by day' },
    ],
    facts: [['Multi-tenant', 'Many restaurants, strictly separated data'], ['5 staff roles', 'From the owner to the kitchen'], ['Under 130 ms', '95% of responses in a local test of 50 busy restaurants'], ['430+ tests', 'Billing, permissions, stock and failures']],
    stack: 'Next.js, TypeScript, MongoDB and Tailwind CSS',
  },
  {
    id: 'vedastay',
    name: 'VedaStay',
    what: 'Hotel management software',
    lights: 'hotel',
    text: 'A white-label platform for hotels, resorts, guest houses and homestays. The front desk, housekeeping, restaurant, events and the hotel’s own booking website work as one system.',
    screens: [
      { title: 'Hotel booking calendar', text: 'Every room and every night on one screen. Bookings from other travel sites arrive through iCal, and a clash is reported before the guest does.', src: vedaCalendar, alt: 'Booking calendar with rooms, guests and a warning about a room that is booked twice' },
      { title: 'Direct booking website', text: 'Each hotel receives its own website with online booking, in one of five designs and under its own name.', src: vedaSite, phone: vedaSitePhone, alt: 'Website of a sample hotel called The Lake Court, with illustrated arches', phoneAlt: 'The same hotel website on a phone' },
      { title: 'Housekeeping management', text: 'The key rack shows which rooms are free, occupied or waiting to be cleaned. Staff update it from their phones.', src: vedaRooms, alt: 'Key rack with the state of each room on two floors' },
      { title: 'Restaurant and room service', text: 'Guests order from their room or table. The kitchen sees each ticket, and the amount goes on the room bill.', src: vedaKitchen, alt: 'Kitchen screen with orders from rooms 201 and 207' },
    ],
    facts: [['White-label', 'Own name, logo, colours and web address'], ['5 designs', 'For the hotel’s website'], ['Razorpay and Stripe', 'Through the hotel’s own account'], ['1,300+ tests', 'Bookings, bills, taxes and permissions']],
    stack: 'Next.js, TypeScript, MongoDB and Tailwind CSS',
  },
  {
    id: 'curecounter',
    name: 'CureCounter',
    what: 'Medical store billing software',
    lights: 'cure',
    text: 'Billing, stock and customer credit for medical stores, on the phone and the computer. It continues to work without internet and synchronises when the connection returns.',
    screens: [
      { title: 'Medical billing software', text: 'Search by name, salt or barcode, and sell strips or single tablets. The batch that expires first is sold first.', src: cureBill, phone: cureBillPhone, alt: 'Bill with four medicines, their batches and the amount to pay', phoneAlt: 'The same bill on a phone' },
      { title: 'Expiry and stock alerts', text: 'Medicines that expire soon are listed with their rack and their value, in time to return them to the supplier.', src: cureExpiry, alt: 'List of expired medicines and those that expire next month' },
      { title: 'Sales and GST reports', text: 'Sales by day, the best-selling medicines, payment methods and a file for the accountant.', src: cureReports, alt: 'Sales report for December with a chart and the most sold medicines' },
    ],
    facts: [['Works offline', 'Bills are stored safely until the internet is back'], ['PDF, Excel, CSV', 'A supplier’s bill fills in the stock'], ['2 languages', 'Hindi and English'], ['210+ tests', 'Stock, money and synchronisation']],
    stack: 'Next.js, TypeScript, MongoDB, IndexedDB and PWA',
  },
  {
    id: 'gymsaarthi',
    name: 'GymSaarthi',
    what: 'Gym management software',
    lights: 'gym',
    text: 'Members, fees, reminders, attendance and training plans for gyms. Every morning it shows the owner whose plan has ended and who still has to pay.',
    screens: [
      { title: 'Fee reminders on WhatsApp', text: 'Everyone who has to pay, in one list. The message is written already: call or send it with one tap.', src: gymReminders, phone: gymRemindersPhone, alt: 'Reminders for 24 members with buttons for calling and WhatsApp', phoneAlt: 'The same reminders on a phone' },
      { title: 'Gym membership management', text: 'Plan, balance, payments, visits and training of each member on one page.', src: gymMember, alt: 'Page of a member with six days left and 900 rupees due' },
      { title: 'QR code attendance system', text: 'Members scan a code at the door. The owner sees who came, who has not paid and which hours are busy.', src: gymEntry, alt: 'Entry list of today beside a chart of the busiest hours' },
      { title: 'Business dashboard', text: 'The collection of the day, the month so far and everything that needs attention.', src: gymHome, alt: 'Dashboard with 5,400 rupees collected today and a list of tasks' },
    ],
    facts: [['4 roles', 'Owner, reception, trainer and member'], ['Works offline', 'Entry and fees continue without internet'], ['2 languages', 'Hindi and English'], ['190+ tests', 'Fees, plans, roles and synchronisation']],
    stack: 'Next.js, TypeScript, MongoDB, IndexedDB and PWA',
  },
  {
    id: 'cluebuddy',
    name: 'ClueBuddy',
    what: 'Interactive treasure hunt game',
    lights: 'clue',
    text: 'Parents answer five questions and print a few cards. A phone then turns their home into an adventure with their child as the hero. Cafés and hotels can run it for their guests.',
    screens: [
      { title: 'Interactive web game development', text: 'Five illustrated story worlds, riddles for three age groups and ten kinds of puzzles, all in the browser.', src: clueMake, alt: 'Choice of five worlds, with a doll’s house that has become a pirate ship' },
      { title: 'Printable QR code cards', text: 'Each hunt creates its own cards, invitations and certificates, ready for A4 or US Letter.', src: clueCards, alt: 'Preview of eight printable cards with QR codes' },
      { title: 'Real-time control room', text: 'Parents follow each team live from their own phone, send a hint or speak through the character.', src: clueRoom, alt: 'Control room with the progress of a team and buttons for sending help' },
    ],
    facts: [['5 worlds', 'Pirates, space, detective, dinosaurs, your story'], ['10 puzzles', 'In three levels of difficulty'], ['No accounts', 'Children enter a first name only'], ['Works offline', 'The game continues in every corner of the house']],
    stack: 'Next.js, TypeScript, MongoDB, Blender and PWA',
  },
  {
    id: 'smart-school',
    name: 'Smart School',
    what: 'School management system',
    lights: 'school',
    text: 'A complete system for schools from Nursery to Class 12. Attendance, fees, exams, timetable, library, transport and payroll, with separate logins for teachers and families.',
    screens: [
      { title: 'Student attendance system', text: 'Teachers mark the register on their phone. The office calls or messages the parents of absent children.', src: schoolMonth, phone: schoolMarkPhone, alt: 'Attendance register of Class 5 B for December', phoneAlt: 'Teacher’s phone while marking the register' },
      { title: 'School fee management', text: 'Fee setup by class, concessions, late fees, numbered receipts and a list of who still owes.', src: schoolFees, alt: 'Fee collection of today with the latest receipts' },
      { title: 'Timetable, exams and report cards', text: 'A timetable for each class and teacher, mark sheets, grades and printed report cards.', src: schoolTimetable, alt: 'Weekly timetable of Class 5 B' },
      { title: 'Parent and student portal', text: 'Attendance, homework, results, fees and messages of each child in one place.', src: schoolChild, alt: 'Parent’s view of a child with attendance and homework' },
    ],
    facts: [['5 account types', 'Principal, office, teacher, parent, student'], ['Own database', 'For each school'], ['White-label', 'Own name, logo, colour and address'], ['420+ tests', 'Fees, marks, attendance and permissions']],
    stack: 'Next.js, TypeScript, MongoDB and Tailwind CSS',
  },
]
