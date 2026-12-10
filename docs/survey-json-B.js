// capture-json.js

let jsonB = {
	survey_json: {
		elements: [
			////////////////////////// section /////////////////////////
			{
				type: 'html',
				html: `
					<h3>Section OB - Open Questions B</h3>
					`,
			},
				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<h4>OB1 - Any harder than the rest?</h4>
					<p>Are there any that come to mind? Can we look at them?</p>
					<p>Show the full gallery and scroll left and right to show the set of thumbnails</p>
					<p>(do not dwell on this question - allow the user to say if any come to mind, without further prompting)</p>
				`,
			},		
			{
				type: 'radiogroup',
				title: "OB1 probe further?", 
				name: 'probe_OB1_YN', 
				choices: [
					'Yes',
					'No - NA',
					'No - already discussed',
				]
			},  
			{
				type: 'text',
				name: 'OB1TaskNos',
				title: 'Task numbers for OB1 positive/negative experience',
				maxlength: 10,
				visibleIf: '{probe_OB1_YN} = "Yes"',
			},  
			{
				type: 'checkbox',
				title: 'OB1 Probes',
				description: 'What made a difference to your progress?',
				name: 'OB1_probes',
				visibleIf: '{probe_OB1_YN} = "Yes"',
				choices: [
					'Were some problems just too unfamiliar?',
					'Did it feel like some were trick questions?',
					'Were you worried about spelling?',
				],
				showOtherItem: true,
				required: true,			
			},
				// --------------------------------------------------------
			{
				type: 'html',
				html: 'OB2 - Any others that took more or less time than the rest?',
				description: 'guidance',
			},
			{
				type: 'radiogroup',
				title: "OB2 probe further?", 
				name: 'probe_OB2_YN', 
				choices: [
					'Yes',
					'No - NA',
					'No - already discussed',
				]
			},  
			{
				type: 'html',
				html: `
					<p>Are there any that come to mind? Can we look at them?</p>
					`,
				description: 'Show the full gallery and scroll left and right to show the set of thumbnails',
				visibleIf: '{probe_OB2_YN} = "Yes"',
			},
			{
				type: 'text',
				name: 'OB2TaskNos',
				title: 'Task numbers for OB2 longer/shorter time to do',
				maxlength: 10,
				visibleIf: '{probe_OB2_YN} = "Yes"',
			},  
			{
				type: 'checkbox',
				title: 'OB2 Probes',
				description: 'What made a difference to your progress?',
				name: 'OB2_probes',
				visibleIf: '{probe_OB2_YN} = "Yes"',
				choices: [
					'Were you happy at the time with your answer?',
					'Are you happy now with your answer?',
				],
				showOtherItem: true,
				required: true,			
			}
		]
	},    
};



