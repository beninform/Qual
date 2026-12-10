// capture-json.js

let jsonA = {

	survey_json: {
		elements: [
			{
				type: 'html',
				html: '<h3>Section LA - General Impressions</h3>',
				name: 'notSaved',
			},
			{
				type: 'rating',
				name: 'likert_A1',
				title: 'LA1 - The problems were reasonably easy',
				description: '...an overall impression',
				minRateDescription: 'Strongly disagree',
				maxRateDescription: 'Strongly Agree',
				displayMode: 'buttons',
				rateValues: [0,1,2,3,4,5,6,7,8,9,10]
			}, 
			{
				type: 'rating',
				name: 'likert_A2',
				title: 'LA2 - I would estimate I got most of them right',
				description: 'ask the user to choose a level from the scale',
				minRateDescription: 'Strongly disagree',
				maxRateDescription: 'Strongly Agree',
				displayMode: 'buttons',
				rateValues: [0,1,2,3,4,5,6,7,8,9,10]
			}, 
			{
				type: 'rating',
				name: 'likert_A3',
				title: 'LA3 - The problems were quite challenging',
				description: '...an overall impression',
				minRateDescription: 'Strongly disagree',
				maxRateDescription: 'Strongly Agree',
				displayMode: 'buttons',
				rateValues: [0,1,2,3,4,5,6,7,8,9,10]
			}, 						
			{
				type: 'rating',
				name: 'likert_A4',
				title: 'LA4 - I probably got quite a few wrong',
				description: 'pick a level from the scale',
				minRateDescription: 'Strongly disagree',
				maxRateDescription: 'Strongly Agree',
				displayMode: 'buttons',
				rateValues: [0,1,2,3,4,5,6,7,8,9,10]
			}, 	
			{
				type: 'rating',
				name: 'likert_A5',
				title: 'LA5 - Assistance from an AI opinion would have helped',
				description: 'pick a level from the scale',
				minRateDescription: 'Strongly disagree',
				maxRateDescription: 'Strongly Agree',
				displayMode: 'buttons',
				rateValues: [0,1,2,3,4,5,6,7,8,9,10]
			}, 						
			{
				type: 'html',
				html: 'Note this last Likert item value before continuing - you will refer to it for the next section.',
				name: 'notSaved',
			},





				////////////////////////////////////////////////////////////
				////////////////////////// section /////////////////////////
				{
					type: 'html',
					html: `
						<h3>Section OA - Open Questions A</h3>
						<p>Responses will be transcribed for this section.</p>
						<p>Use the controls here to indicate whether probes are used and which ones.</p>
						<p>Begin by drawing attention to the user's response to the previous likert item.</p>
						`,
				},
				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OA1 - Can you tell me why you scored at that level</p>
					`,
				description: 'Can you use the back button?',
			},
			{
				type: 'radiogroup',
				title: "OA1 probe further?", 
				name: 'probe_OA1_YN', 
				choices: [
					'Yes',
					'No - NA',
					'No - already discussed',
				]
			},  
			{
				type: 'checkbox',
				title: 'OA1 Probes',
				description: 'What would make you score your last answer higher/lower on the scale?',
				name: 'probe_OA1_elements',
				visibleIf: '{probe_OA1_YN} = "Yes"',
				choices: [
					'[ncr] Would it be different if there were more/fewer suggestions? How?',
					'[AI] What do you think of the quality of the suggestions?',
					'[AI] Was there always a correct suggestion, in your opinion?',
					'Would you expect answers like these if you were to search online?',
					'Do you think the main benefit of suggested rules is ideas or vocabulary?',
				],
				showOtherItem: true,
				required: true,			
			},
				// --------------------------------------------------------
			{
				type: 'html',
				html: 'OA2 - On the whole, what was it like for you doing these tasks?',
				description: 'guidance',
			},
			{
				type: 'radiogroup',
				title: "OA2 probe further?", 
				name: 'probe_OA2_YN', 
				choices: [
					'Yes',
					'No - NA',
					'No - already discussed',
				]
			},  
			{
				type: 'html',
				html: `
					<p>OA2 Probes</p>
					<p>(Show gallery) Here are all the tasks. Can you recall any positive or negative experiences?</p>
					<p>Are there any tasks that come to mind? Can we look at them?</p>
					`,
				description: 'Show the full gallery and scroll left and right to show the set of thumbnails',
				visibleIf: '{probe_OA2_YN} = "Yes"',
			},
			{
				type: 'text',
				name: 'TaskNosForOA2',
				title: 'Task numbers for OA2 positive/negative experience',
				maxlength: 10,
				visibleIf: '{probe_OA2_YN} = "Yes"',
			},  
			{
				type: 'checkbox',
				title: 'OA2 Probes',
				description: 'Positive or negative experiences',
				name: 'OA2_probes',
				visibleIf: '{probe_OA2_YN} = "Yes"',
				choices: [
					'Was this a positive or negative experience for you?',
					'What about it made you feel that way?',
					'Is there another task that stands out as positive or negative? [Repeat: pos/neg? why?]',
					'Which felt more important to you, getting a problem right or going quickly?',
					'Did you feel a sense of success when you solved a problem?',
					'Did you feel frustrated or elated or both?',
					'Was there an issue for you about using the "correct" terms?',
					'Did you find using the web app ok?',
				],
				showOtherItem: true,
				required: true,			
			}
		]
	},    
};



