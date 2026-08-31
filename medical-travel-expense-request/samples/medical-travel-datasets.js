window.DATASETS = {
  "samples": [
    {
      "id": "reference",
      "name": "Reference Data",
      "data": {
        "claimNumber": "20042047",
        "workerName": "Madeleine Willson",
        "workerAppId": "712041",
        "submittedAt": "March 28, 2024 20:43",
        "prescriptionDrugs": [
          {
            "drugName": "Naproxen",
            "prescriptionDate": "February 28, 2024",
            "datePurchased": "February 29, 2024",
            "healthcareProviderName": "Dr. Best",
            "paidAmount": "$20.00"
          }
        ],
        "otcDrugs": [
          {
            "drugName": "Advil",
            "datePurchased": "March 28, 2024",
            "paidAmount": "$8.00",
            "sellersName": "Shoppers Drug Mart",
            "reasonForPurchasing": "Pain"
          }
        ],
        "medicalSupplies": [
          {
            "itemPurchased": "Tensor",
            "datePurchased": "February 28, 2024",
            "wasPrescribed": "Yes",
            "healthcareProviderName": "Dr. Best",
            "paidAmount": "$10.00",
            "sellersName": "Shoppers DrugMart"
          }
        ],
        "parking": [
          {
            "address": "333 St Mary Ave, Winnipeg MB R3C4A5, Canada",
            "date": "March 28, 2024",
            "paidAmount": "$10.00",
            "meterUsed": "yes",
            "meterNumber": "12245"
          }
        ],
        "mileage": [
          {
            "appointmentDate": "March 28, 2024",
            "facilityAddress": "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada",
            "workplaceAddress": "WCB, 333 Broadway, Winnipeg MB R3C 4W3,Canada",
            "numberOfKm": "20 km"
          }
        ],
        "busTaxi": [
          {
            "appointmentDate": "March 28, 2024",
            "startingAddress": "",
            "facilityAddress": "HSC Winnipeg Women’s Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada",
            "busOrTaxi": "Bus",
            "totalFarePaid": "$3.00"
          },
          {
            "appointmentDate": "March 27, 2024",
            "startingAddress": "25 Furby St, Winnipeg MB R3C2A2, Canada",
            "facilityAddress": "440 Edmonton St, Winnipeg MB R3B 2M4, Canada",
            "busOrTaxi": "Taxi",
            "totalFarePaid": "$15.00"
          }
        ]
      }
    },
    {
      "id": "multiple-expenses",
      "name": "Multiple Expenses",
      "data": {
        "claimNumber": "99999999",
        "workerName": "John Doe",
        "workerAppId": "888888",
        "submittedAt": "April 02, 2024 10:15",
        "prescriptionDrugs": [
          {
            "drugName": "Naproxen",
            "prescriptionDate": "March 01, 2024",
            "datePurchased": "March 02, 2024",
            "healthcareProviderName": "Dr. Best",
            "paidAmount": "$25.00"
          },
          {
            "drugName": "Gabapentin",
            "prescriptionDate": "March 01, 2024",
            "datePurchased": "March 03, 2024",
            "healthcareProviderName": "Dr. Best",
            "paidAmount": "$45.00"
          },
          {
            "drugName": "Cyclobenzaprine",
            "prescriptionDate": "March 15, 2024",
            "datePurchased": "March 15, 2024",
            "healthcareProviderName": "Dr. Smith",
            "paidAmount": "$15.00"
          }
        ],
        "otcDrugs": [
          {
            "drugName": "Tylenol",
            "datePurchased": "March 10, 2024",
            "paidAmount": "$12.00",
            "sellersName": "Shoppers Drug Mart",
            "reasonForPurchasing": "Headache"
          },
          {
            "drugName": "Ibuprofen",
            "datePurchased": "March 12, 2024",
            "paidAmount": "$9.00",
            "sellersName": "Rexall",
            "reasonForPurchasing": "Inflammation"
          }
        ],
        "medicalSupplies": [
          {
            "itemPurchased": "Knee Brace",
            "datePurchased": "March 05, 2024",
            "wasPrescribed": "Yes",
            "healthcareProviderName": "Dr. Best",
            "paidAmount": "$85.00",
            "sellersName": "Medical Supply Co"
          },
          {
            "itemPurchased": "Ice Pack",
            "datePurchased": "March 06, 2024",
            "wasPrescribed": "No",
            "healthcareProviderName": "",
            "paidAmount": "$15.00",
            "sellersName": "Pharmacy"
          }
        ],
        "parking": [
          {
            "address": "Clinic, 100 Main St, Winnipeg",
            "date": "March 01, 2024",
            "paidAmount": "$5.00",
            "meterUsed": "yes",
            "meterNumber": "1001"
          },
          {
            "address": "Hospital, 200 Broadway, Winnipeg",
            "date": "March 15, 2024",
            "paidAmount": "$12.00",
            "meterUsed": "no",
            "meterNumber": ""
          }
        ],
        "mileage": [
          {
            "appointmentDate": "March 01, 2024",
            "facilityAddress": "Clinic, 100 Main St, Winnipeg",
            "workplaceAddress": "Office, 500 Portage Ave, Winnipeg",
            "numberOfKm": "10 km"
          },
          {
            "appointmentDate": "March 15, 2024",
            "facilityAddress": "Hospital, 200 Broadway, Winnipeg",
            "workplaceAddress": "Office, 500 Portage Ave, Winnipeg",
            "numberOfKm": "15 km"
          }
        ],
        "busTaxi": [
          {
            "appointmentDate": "March 10, 2024",
            "startingAddress": "Home, 123 Elm St, Winnipeg",
            "facilityAddress": "Physiotherapy, 456 Oak St, Winnipeg",
            "busOrTaxi": "Taxi",
            "totalFarePaid": "$22.00"
          },
          {
            "appointmentDate": "March 12, 2024",
            "startingAddress": "Physiotherapy, 456 Oak St, Winnipeg",
            "facilityAddress": "Home, 123 Elm St, Winnipeg",
            "busOrTaxi": "Taxi",
            "totalFarePaid": "$25.00"
          },
          {
            "appointmentDate": "March 20, 2024",
            "startingAddress": "Home, 123 Elm St, Winnipeg",
            "facilityAddress": "Specialist, 789 Pine St, Winnipeg",
            "busOrTaxi": "Bus",
            "totalFarePaid": "$3.25"
          }
        ]
      }
    },
    {
      "id": "long-data",
      "name": "Long Data (Wraps)",
      "data": {
        "claimNumber": "12345678",
        "workerName": "Elizabeth Longname-Hyphenated",
        "workerAppId": "111222",
        "submittedAt": "May 10, 2024 14:30",
        "prescriptionDrugs": [
          {
            "drugName": "This is a very long drug name that should wrap onto the next line gracefully",
            "prescriptionDate": "April 15, 2024",
            "datePurchased": "April 16, 2024",
            "healthcareProviderName": "Dr. Very Long Healthcare Provider Name at the Clinic of Excellence",
            "paidAmount": "$150.00"
          }
        ],
        "otcDrugs": [
          {
            "drugName": "Another extremely long over the counter medication description for testing purposes",
            "datePurchased": "April 20, 2024",
            "paidAmount": "$25.50",
            "sellersName": "The Super Fantastic Mega Pharmacy on the Corner of Main and Broadway",
            "reasonForPurchasing": "Severe and unrelenting pain in the lower back region following the accident"
          }
        ],
        "medicalSupplies": [
          {
            "itemPurchased": "Custom Molded Orthopedic Support Brace for Left Knee with Hinge",
            "datePurchased": "April 25, 2024",
            "wasPrescribed": "Yes",
            "healthcareProviderName": "Dr. Specialist with a really long name",
            "paidAmount": "$450.00",
            "sellersName": "Advanced Medical Orthopedic Supply Company Incorporated"
          }
        ],
        "parking": [
          {
            "address": "The Very Big Hospital Complex, North Wing, Level 3 Parking Structure, 999 Medical Center Drive, Suite 100, Winnipeg MB R3C 9Z9, Canada",
            "date": "April 25, 2024",
            "paidAmount": "$18.50",
            "meterUsed": "yes",
            "meterNumber": "MTR-998877665544"
          }
        ],
        "mileage": [
          {
            "appointmentDate": "April 25, 2024",
            "facilityAddress": "The Very Big Hospital Complex, North Wing, Level 3 Parking Structure, 999 Medical Center Drive, Suite 100, Winnipeg MB R3C 9Z9, Canada",
            "workplaceAddress": "The Really Huge Industrial Manufacturing Plant, Building C, Floor 2, 888 Industrial Park Road, Winnipeg MB R2W 8Y8, Canada",
            "numberOfKm": "145 km"
          }
        ],
        "busTaxi": [
          {
            "appointmentDate": "April 30, 2024",
            "startingAddress": "The Really Huge Industrial Manufacturing Plant, Building C, Floor 2, 888 Industrial Park Road, Winnipeg MB R2W 8Y8, Canada",
            "facilityAddress": "The Very Big Hospital Complex, North Wing, Level 3 Parking Structure, 999 Medical Center Drive, Suite 100, Winnipeg MB R3C 9Z9, Canada",
            "busOrTaxi": "Handi-Transit Specialized Bus Service",
            "totalFarePaid": "$12.50"
          }
        ]
      }
    }
  ]
};
