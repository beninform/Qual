// capture-json.js

let jsonC = {
  	survey_json: {
		elements: [
				////////////////////////// section /////////////////////////
			{
				type: 'html',
				html: '<h3>Section OC - Open Questions C</h3>',
				// name: 'notSaved',
			},

				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC1 - This is showing some tasks you did relatively quickly</p>
					<p>Do you remember any of them?</p>
					<p>(show Min button sub-gallery)</p>
				`,
			},
			{
				type: 'text',
				name: 'OC1TaskNos',
				title: 'Task numbers for OC1 faster task completion',
				maxlength: 10,
			},  
			{
				type: 'radiogroup',
				title: "OC1 probe further?", 
				name: 'probe_OC1_YN', 
				choices: [
					'Yes',
					'No - NA',
					'No - already discussed',
				]
			},  
			{
				type: 'checkbox',
				title: 'OC1 Probes',
				description: 'Are there any you can talk about? Anything you recall about this that might have made it quicker to complete?',
				name: 'OC1_probes',
				visibleIf: '{probe_OC1_YN} = "Yes"',
				choices: [
					'Was it just an easier problem?', 
					'If it was instant recognition, how do you think that worked?',
					'[AI] Were the candidate rules helpful?',
					'Are there any candidate rules that are close but wrong?',
					'Did you feel like you became more familiar with the way the tasks worked? Did you get help on this one?',
				],
				showOtherItem: true,
				required: true,			
			},



			
				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC2 - Here are some you did relatively slowly</p>
					<p>Do you remember any of them?</p>
					<p>(show Max button sub-gallery)</p>
					<p>(if three timeouts, consider UQ sub-gallery)</p>
				`,
			},
			{
				type: 'text',
				name: 'OC2TaskNos',
				title: 'Task numbers for OC2 slower task completion',
				maxlength: 10,
			},  
			{
				type: 'radiogroup',
				title: "OC2 probe further?", 
				name: 'probe_OC2_YN', 
				choices: [
					'Yes',
					'No - NA',
					'No - already discussed',
				]
			},  
			{
				type: 'checkbox',
				title: 'OC2 Probes',
				description: 'Are there any you can talk about? Anything that made them slower?',
				name: 'OC2_probes',
				visibleIf: '{probe_OC2_YN} = "Yes"',
				choices: [
					'Was it just a harder problem?',
					'How many different ideas do you think you went through - even momentarily?',
					'[ncr] Would these candidate rules have been helpful?',
					'[AI] Were the candidate rules not helpful?',
					'[AI] Were the candidate rules all wrong?', 
					'Did you feel like it was a new kind of problem?',
					'Was it a longer or more tricky rule to write out?',
					'Did something else happen (eg, interruption)?',
				],
				showOtherItem: true,
				required: true,			
			},



			
				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC3 - What do you think might have helped with these slower ones?</p>
				`,
			},
			{
				type: 'radiogroup',
				title: "OC3 probe further?", 
				name: 'probe_OC3_YN', 
				choices: [
					'Yes',
					'No - NA',
					'No - already discussed',
				]
			},  
			{
				type: 'checkbox',
				title: 'OC3 Probes',
				description: 'What about candidate rules to assist with this task?',
				name: 'OC3_probes',
				visibleIf: '{probe_OC3_YN} = "Yes"',
				choices: [
					'(show rules) Are these suggested rules helpful here?',
					'(show rules) How are these helpful or unhelpful?',
					'(show rules) Are these AI suggestions reliable?',
					'Are you concerned that AI suggestions might be a waste of time?',
				],
				showOtherItem: true,
				required: true,			
			},



			
				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC4 - This shows your skipped tasks (if any).</p>
					<p>Do you remember them?</p>
				`,
			},
			{
				type: 'text',
				name: 'OC4TaskNos',
				title: 'Task numbers for OC4 Skip button sub-gallery',
				maxlength: 10,
			},  
			{
				type: 'radiogroup',
				title: "OC4 probe further?", 
				name: 'probe_OC4_YN', 
				choices: [
					'Yes',
					'No - NA no skips',
					'No - already discussed',
				]
			},  
			{
				type: 'checkbox',
				title: 'OC4 Probes',
				description: 'Is there anything you recall about one of these that made you want to skip?',
				name: 'OC4_probes',
				visibleIf: '{probe_OC4_YN} = "Yes"',
				choices: [
					'Was it just a harder problem?',
					'Did you feel like it was a new kind of problem?',
					'How did you use the time (x seconds) before skipping?',
					'How many different ideas do you think you went through - even momentarily?',
					'[AI] Are the candidate rules not helpful?',
					'(show rules) Are the candidate rules all wrong?',
				],
				showOtherItem: true,
				required: true,			
			},



				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC5 - This shows your timeout tasks (if any)</p>
					<p>Do you remember them?</p>
				`,
			},
			{
				type: 'text',
				name: 'OC5TaskNos',
				title: 'Task numbers for OC5 Timeout (Max) sub-gallery',
				maxlength: 10,
			},  
			{
				type: 'radiogroup',
				title: "OC5 probe further?", 
				name: 'probe_OC5_YN', 
				choices: [
					'Yes',
					'No - NA, no timeouts',
					'No - already discussed',
				]
			},  
			{
				type: 'checkbox',
				title: 'OC5 Probes',
				description: 'description',
				name: 'OC5_probes',
				visibleIf: '{probe_OC5_YN} = "Yes"',
				choices: [
					'Did you feel like it was a new kind of problem?',
					'Was it too technical?',
					'Was there too much counting involved?',
					'Did you lose track - have too many different ideas to go through?',
					'Was it just a much harder problem?',
					'[AI] Are the candidate rules not helpful?',
					'[ncr] Would these AI suggestions have helped?',
				],
				showOtherItem: true,
				required: true,			
			},


				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC6 - This shows the tasks people found too difficult in a previous study.</p>
					<p>Do you remember these?</p>
				`,
			},
			{
				type: 'text',
				name: 'OC6TaskNos',
				title: 'Task numbers for OC6 Hard button sub-gallery',
				maxlength: 10,
			},  
			{
				type: 'radiogroup',
				title: "OC6 probe further?", 
				name: 'probe_OC6_YN', 
				choices: [
					'Yes',
					'No - NA',
					'No - already discussed',
				]
			},  
			{
				type: 'checkbox',
				title: 'OC6 Probes',
				description: 'Can we look into how you did on these compared to your other tasks?',
				name: 'OC6_probes',
				visibleIf: '{probe_OC6_YN} = "Yes"',
				choices: [
					'[AI] [incorrect/skip/timeout] Were the AI rules all wrong?',
					'[AI] [correct] Do you think the AI rules helped?',
					'Did they make a decisive difference?',
					'[ncr] [incorrect/skip/timeout] Would these AI rules have helped?',
					'[ncr] [correct] Do you think the AI rules would have helped? How?',
					'[correct] [show their UQ timings] What do you think about these timing comparisons?',
					'[skipped] [show their LQ timings] What do you think about these timing comparisons?',
				],
				showOtherItem: true,
				required: true,			
			},



				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC7 - How did the time pressure influence the way you approached the problems?</p>
				`,
			},
			{
				type: 'radiogroup',
				title: "OC7 probe further?", 
				name: 'probe_OC7_YN', 
				choices: [
					'Yes',
					'No - NA',
					'No - already discussed',
				]
			},  
			{
				type: 'checkbox',
				title: 'OC7 Probes',
				description: 'Without the time pressure, what would you have done differently? Why?',
				name: 'OC7_probes',
				visibleIf: '{probe_OC7_YN} = "Yes"',
				choices: [
					'Would you have just kept on trying for much longer?',
					'Would it make little difference?',
					'[AI] Did you use the candidate rules to save time?',
					'[ncr] Would having the candidate rules save time?',
					'Did the time pressure distract from your focus?',
					'Did the time pressure add to your focus?',
				],
				showOtherItem: true,
				required: true,			
			}
		]
	},
};



