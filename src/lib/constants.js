export const SITE_NAME = "CaterPro";

export const EVENT_TYPES = ["Wedding", "Corporate Event", "Birthday Party", "Outdoor Event", "Family Gathering", "Other"];

export const MENU_CATEGORIES = ["Appetizer", "Main Course", "Side Dish", "Salad", "Dessert", "Beverage", "Snack"];

export const EVENT_FLOW = ["Confirmed", "Preparation", "In Progress", "Completed"];

export const BOOKING_STATUSES = ["Pending", "Confirmed", "Preparation", "In Progress", "Completed", "Rejected", "Cancelled"];

export const PAYMENT_STATUSES = ["Pending", "Paid", "Failed", "Refunded"];

export const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='#D6E8E1'/><g fill='none' stroke='#2F7561' stroke-width='10' stroke-linecap='round'><path d='M280 360h240'/><path d='M300 360a100 100 0 0 1 200 0'/><path d='M400 250v-30'/><circle cx='400' cy='210' r='12'/></g></svg>`
  );
