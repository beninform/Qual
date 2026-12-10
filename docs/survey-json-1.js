// capture-json.js

let captureJson1 = {
	survey_json: {
		elements: [
			{
				type: 'text',
				name: 'prolificId', 
				title: "Participant code", 
				placeholder: 'Prolific ID',
				size: 30,
				// isRequired: true,
			}, 
			{
				type: 'radiogroup',
				name: 'studyArm', 
				title: "Study arm", 
				description: 'wcr: with candidate rules, ncr: no candidate rules',
				isRequired: true,
				choices: ['wcr', 'ncr'],
			}, 			
			{
				type: "text",
				name: "investigatorId",
				title: "Investigator",
				// size: 10,
				// isRequired: true,
				// choices: ["AW", "II", "BW", "I4", "I5"]
			},
			// {
			// 	type: 'checkbox',
			// 	name: 'interviewParams', 
			// 	title: "Meeting method used", 
			// 	description: "Select more than one, if appropriate.",
			// 	// isRequired: true,
			// 	choices: ['zoom', 'google meet', 'teams', 'in-person'], 
			// 	showOtherItem: true,
			// },	  
		]
	},    
};



