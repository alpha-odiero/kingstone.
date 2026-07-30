# Google Sheets Automation Setup

This document explains how to configure Google Sheets to automatically store reservation and order submissions from Web3Forms.

## Option 1: Web3Forms Google Sheets Integration (Recommended)

Web3Forms has built-in Google Sheets integration:

1. Log in to your [Web3Forms Dashboard](https://dashboard.web3forms.com)
2. Select your project using the access key: `e912d4ed-6a39-4e25-8c1d-623d1bd037a9`
3. Go to **Integrations** → **Google Sheets**
4. Click **Connect to Google Sheets**
5. Create two worksheets in your Google Sheet:

### Sheet 1: Reservations

| Column Header        | Description                    |
|----------------------|--------------------------------|
| Name                 | Customer full name             |
| Email                | Customer email address         |
| Phone                | Customer phone number          |
| Reservation Date     | Date of reservation            |
| Reservation Time     | Time of reservation            |
| Guests               | Number of guests               |
| Notes                | Special requests               |
| Submission Timestamp | Auto-filled submission time    |

### Sheet 2: Orders

| Column Header        | Description                    |
|----------------------|--------------------------------|
| Name                 | Customer full name             |
| Email                | Customer email address         |
| Phone                | Customer phone number          |
| Delivery/Pickup      | Delivery or pickup selection   |
| Address              | Delivery address (if delivery) |
| Ordered Items        | Items ordered with quantities  |
| Quantity             | Item quantities                |
| Notes                | Special instructions           |
| Submission Timestamp | Auto-filled submission time    |

6. Map the form fields to the corresponding columns in Web3Forms dashboard.

## Option 2: Google Apps Script (Manual)

If you prefer manual control, create a Google Apps Script in your Google Sheet:

1. Open your Google Sheet
2. Go to **Extensions** → **Apps Script**
3. Create a new script with a `doPost(e)` function that parses the incoming JSON payload and writes to the appropriate sheet
4. Deploy as a web app and use the web app URL as a Web3Forms webhook redirect URL

## How Web3Forms Data Flows

```
User fills form → React component sends POST to Web3Forms API
                                        ↓
                              Web3Forms processes data
                                        ↓
                            ┌───────────┴───────────┐
                            ↓                       ↓
                    Autoresponder Email      Google Sheets Row
                    (confirmation sent       (stored via
                     to customer)            integration)
```

All data is sent directly from the React frontend to Web3Forms — no backend server is required.
