window.DATASETS = {
  "samples": [
    {
      "id": "dataset-1",
      "name": "Dataset 1 (Reference)",
      "data": {
        "claimNumber": "20042047",
        "workerAppId": "712041",
        "workerName": "Madeleine Willson",
        "reportDate": "March 15, 2024",
        "submittedAt": "March 19, 2024 19:21",
        "returnToWork": {
          "status": "returned",
          "date": "March 15, 2024"
        },
        "workingStatus": {
          "fullDutiesRegularHours": false,
          "fullDutiesReducedHours": false,
          "modifiedDutiesRegularHours": false,
          "modifiedDutiesReducedHours": true,
          "other": false,
          "otherDescription": ""
        },
        "returnToWorkProgress": "Terrible. Testing Testing",
        "expectedReturnDate": "",
        "returnToWorkConcerns": "",
        "employerContact": {
          "name": "",
          "date": ""
        },
        "recovery": {
          "fullyRecovered": true,
          "comments": ""
        },
        "painLevel": 4,
        "medicalTreatment": {
          "receivingTreatment": false,
          "providerType": "",
          "lastTreatmentDate": "",
          "lastProviderName": "",
          "nextTreatmentDate": "",
          "nextProviderName": "",
          "physiotherapyFrequency": ""
        },
        "medication": {
          "takingMedication": false,
          "name": ""
        },
        "homeExercises": {
          "doingExercises": false,
          "exercises": ""
        },
        "additionalInformation": "No info Testing Testing"
      }
    },
    {
      "id": "dataset-2",
      "name": "Dataset 2 (Different Worker)",
      "data": {
        "workerName": "John Doe",
        "claimNumber": "98765432",
        "workerAppId": "998877",
        "submittedAt": "April 1, 2024 10:00",
        "returnToWork": {
          "status": "not_returned",
          "date": ""
        },
        "workingStatus": {
          "fullDutiesRegularHours": false,
          "fullDutiesReducedHours": false,
          "modifiedDutiesRegularHours": false,
          "modifiedDutiesReducedHours": false,
          "other": false,
          "otherDescription": ""
        },
        "returnToWorkProgress": "N/A",
        "expectedReturnDate": "May 1, 2024",
        "returnToWorkConcerns": "I am concerned about my mobility. The workplace requires a lot of walking and standing which I cannot do right now.",
        "employerContact": {
          "name": "Jane Smith",
          "date": "March 20, 2024"
        },
        "recovery": {
          "fullyRecovered": false,
          "comments": "I am still experiencing significant pain in my lower back, especially when sitting or standing for more than 20 minutes. My physical therapist recommended an ergonomic chair and a standing desk transition, but we haven't received approval yet. I've been doing the stretches as prescribed, but progress is very slow. Some days are better than others. Yesterday, I tried to walk to the grocery store and had to turn back halfway because of the pain radiating down my leg. I'm really hoping the next MRI shows some improvement, otherwise the doctor mentioned considering more aggressive interventions like injections or even surgery. The sleep disruption is also taking a toll on my mental health; I can't seem to find a comfortable position at night. Overall, I feel like I am stuck and not making the recovery progress I had hoped for by this point in time. I am very anxious about what this means for my long term career prospects in my current role, as it is quite physically demanding. I will continue to follow the medical advice and attend all scheduled appointments, but it is certainly a frustrating process."
        },
        "painLevel": 8,
        "medicalTreatment": {
          "receivingTreatment": true,
          "providerType": "Physiotherapist and Specialist",
          "lastTreatmentDate": "March 28, 2024",
          "lastProviderName": "Dr. Adams",
          "nextTreatmentDate": "April 15, 2024",
          "nextProviderName": "Dr. Adams",
          "physiotherapyFrequency": "Twice a week"
        },
        "medication": {
          "takingMedication": true,
          "name": "Naproxen 500mg, Gabapentin"
        },
        "homeExercises": {
          "doingExercises": true,
          "exercises": "Core stabilization, pelvic tilts, hamstring stretches, glute bridges, knee-to-chest."
        },
        "additionalInformation": "I would like to request a follow up phone call with my case manager to discuss the potential for vocational rehabilitation or retraining if it turns out I am permanently restricted from returning to my pre-injury duties. I also have some expenses for travel to the specialist that I need to submit. Furthermore, the delay in getting the ergonomic assessment at work is causing me stress, as my employer is asking for a timeline for my return and I cannot provide one until the assessment is complete and the equipment is ordered."
      }
    },
    {
      "id": "dataset-3",
      "name": "Dataset 3 (Minimal Data)",
      "data": {
        "claimNumber": "12345678",
        "workerAppId": "112233",
        "workerName": "Jane Smith",
        "reportDate": "May 20, 2024",
        "submittedAt": "May 20, 2024 10:00",
        "returnToWork": {
          "status": "not_missed",
          "date": ""
        },
        "workingStatus": {
          "fullDutiesRegularHours": false,
          "fullDutiesReducedHours": false,
          "modifiedDutiesRegularHours": false,
          "modifiedDutiesReducedHours": false,
          "other": false,
          "otherDescription": ""
        },
        "returnToWorkProgress": "",
        "expectedReturnDate": "",
        "returnToWorkConcerns": "",
        "employerContact": {
          "name": "",
          "date": ""
        },
        "recovery": {
          "fullyRecovered": true,
          "comments": ""
        },
        "painLevel": 1,
        "medicalTreatment": {
          "receivingTreatment": false,
          "providerType": "",
          "lastTreatmentDate": "",
          "lastProviderName": "",
          "nextTreatmentDate": "",
          "nextProviderName": "",
          "physiotherapyFrequency": ""
        },
        "medication": {
          "takingMedication": false,
          "name": ""
        },
        "homeExercises": {
          "doingExercises": false,
          "exercises": ""
        },
        "additionalInformation": ""
      }
    }
  ]
};
