

let uid = 'bw1';
let tid = 'wcr';
let pid = 'pia';
let participantId = uid;
let dataPipeExperimentId = 'zz01';
let userEnteredTid = '';  // type ID (study arm, with or without candidate rules) - ncr or wcr
let userEnteredUid = '';  // user (prolific) ID - alphanumeric string
let userEnteredIid = '';  // investigator ID - two-character code


let jsPsych = initJsPsych();
let timeline = [];




//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// Welcome Trial gives overall instructions /////////////////////////////////////////////

let welcomeTrial = {
	type: jsPsychHtmlButtonResponse,
    stimulus: capText.welcomeText,
    choices: ['Continue']	
};
// timeline.push(welcomeTrial);




//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// Start Trial captures participant id, investigator and comms method ///////////////////

let startTrial = {
    type: jsPsychSurvey,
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
				type: "dropdown",
				name: "investigatorId",
				title: "Investigator",
				size: 20,
				// isRequired: true,
				choices: ["AW", "II", "BW", "I4", "I5"]
			},
			// {
			// 	type: 'checkbox',
			// 	name: 'interviewParams', 
			// 	title: "Method used", 
			// 	description: "Select more than one, if appropriate.",
			// 	choices: ['zoom', 'google meet', 'teams', 'in-person'], 
			// 	showOtherItem: true,
			// 	required: true,
			// },	  
		]
	},    
    data: {
        collect: true, 
    },
    on_load: function() {
        setFavicon();
    },
    on_finish: function() {
        let responseObj = jsPsych.data.get().last(1).trials[0].response;
        userEnteredUid = responseObj.prolificId;
        userEnteredTid = responseObj.studyArm;
        userEnteredIid = responseObj.investigatorId;
        console.log('userEnteredUid (prolific):', userEnteredUid);
        console.log('userEnteredTid (study arm):', userEnteredTid);
        console.log('userEnteredIid (investigtr):', userEnteredIid);

        document.removeEventListener('keydown', window.tabToggleListener);
    }

};
// timeline.push(startTrial);



//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// part A Trial asks both Likert item and Open questions  ///////////////////////////////
/////////////////// part A Trial uses PAGES layout                         ///////////////////////////////

let partATrial = {
    type: jsPsychSurvey,
    min_width: "1100px",
  	survey_json: {
  		// title: 'Main questionnaire',
  		// completeText: 'Continue',
  		// pageNextText: 'Continue',
  		// pagePrevText: 'Previous',
  		// pages: [
  			// {
				////////////////////////////////////////////////////////////////////
				////////////////////////// page ////////////////////////////////////
  				name: 'page1',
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
			// 	]


  			// },
  			// {
			// 	////////////////////////////////////////////////////////////////////
			// 	////////////////////////// page ////////////////////////////////////
  			// 	name: 'page2',
  			// 	elements: [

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
						////////////////////////// section /////////////////////////
						////////////////////////////////////////////////////////////

					// {
					// 	type: 'text',
					// 	name: 'levelForLA5',
					// 	title: 'Level from Likert LA5 (rules would/did help)',
					// 	maxlength: 10,
					// },  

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

  			// },
  		// ]

	},    
    data: {
        collect: true, 
    },
    on_load: function() {
    	addLikertStyles();
    	let userEnteredTid = 'wcr';
        showStudyArm(userEnteredTid);
        if ( userEnteredTid == 'wcr' ) {
	        updateTextNodeByQRef('LA5', 'LA5 - Assistance from AI suggestions helped');
	        // getControlByTitle('OA1 probe further?');
	        updateProbesOnRadioChange('OA1 probe further?', 'Yes');
        };
    },
};
timeline.push(partATrial);



//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// part B Trial asks only Open (checkbox) questions /////////////////////////////////////

let partBTrial = {
    type: jsPsychSurvey,
    min_width: "1100px",
	survey_json: {
  		// title: 'Main questionnaire',
  		completeText: 'Continue',
  		pageNextText: 'Continue',
  		pagePrevText: 'Previous',		
		pages: [
			{
				////////////////////////////////////////////////////////////////////
				////////////////////////// page ////////////////////////////////////
				name: 'page3',
				elements: [
					////////////////////////////////////////////////////////////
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
			}
		]
	},    
    data: {
        collect: true, 
    },
    on_load: function() {
        console.log('on load B');
        // hideQuestionByQRef('OB1');
        // console.log('userEnteredTid', userEnteredTid);
    },
};
timeline.push(partBTrial);



//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// part C Trial asks Open (checkbox) questions //////////////////////////////////////////
let partCTrial = {
    type: jsPsychSurvey,
    min_width: "1100px",
  	survey_json: {
		elements: [
				////////////////////////////////////////////////////////////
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
    data: {
        collect: true, 
    },
    on_load: function() {
        console.log('on load C');
        // getQuestionDivsByQRef('OC7');
        // hideQuestionByQRef('OC7');
        console.log('userEnteredTid', userEnteredTid);
        updateProbesOnRadioChange('OC1 probe further?', 'Yes');
        updateProbesOnRadioChange('OC2 probe further?', 'Yes');
        updateProbesOnRadioChange('OC5 probe further?', 'Yes');
        updateProbesOnRadioChange('OC6 probe further?', 'Yes');
        updateProbesOnRadioChange('OC7 probe further?', 'Yes');
    },	
}
timeline.push(partCTrial);


//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// part D Trial asks Likert item questions //////////////////////////////////////////////
let partDTrial = {
    type: jsPsychSurvey,
    min_width: "1100px",
  	survey_json: {
		elements: [
				////////////////////////////////////////////////////////////
				////////////////////////// section /////////////////////////
			{
				type: 'html',
				html: '<h3>Section LD - Likert Items D</h3>',
			},


				// --------------------------------------------------------
			{
				type: 'rating',
				name: 'likert_LD1',
				title: 'LD1 - Coming up with ideas for possible rules',
				// description: 'descr.',
				minRateDescription: 'Extremely Easy',
				maxRateDescription: 'Extremely Difficult',
				displayMode: 'buttons',
				rateValues: [1,2,3,4,5,6,7,8,9,10]
			}, 
			// {
			// 	type: 'rating',
			// 	name: 'likert_LD1w',
			// 	title: 'LD1w - Interpreting the rules provided by the AI',
			// 	// description: 'descr.',
			// 	minRateDescription: 'Extremely Easy',
			// 	maxRateDescription: 'Extremely Difficult',
			// 	displayMode: 'buttons',
			// 	rateValues: [1,2,3,4,5,6,7,8,9,10]
			// }, 
			{
				type: 'rating',
				name: 'likert_LD2',
				title: 'LD2 - Testing a given idea on several different diagrams',
				description: 'ie, coping with new ideas coming up as you switched diagrams',
				minRateDescription: 'Extremely Easy',
				maxRateDescription: 'Extremely Difficult',
				displayMode: 'buttons',
				rateValues: [1,2,3,4,5,6,7,8,9,10]
			}, 
			{
				type: 'rating',
				name: 'likert_LD3',
				title: 'LD3 - Being systematic in checking across all twelve diagrams',
				description: 'ie, always maintaining the same rule idea while checking across A and B',
				minRateDescription: 'Extremely Easy',
				maxRateDescription: 'Extremely Difficult',
				displayMode: 'buttons',
				rateValues: [1,2,3,4,5,6,7,8,9,10]
			}, 			
			{
				type: 'rating',
				name: 'likert_LD4',
				title: 'LD4 - Dealing with ambiguity in the diagrams',
				// description: 'description',
				minRateDescription: 'Extremely Easy',
				maxRateDescription: 'Extremely Difficult',
				displayMode: 'buttons',
				rateValues: [1,2,3,4,5,6,7,8,9,10]
			}, 			
			{
				type: 'rating',
				name: 'likert_LD5',
				title: 'LD5 - Judging spatial relationships on the screen',
				description: 'description',
				minRateDescription: 'Extremely Easy',
				maxRateDescription: 'Extremely Difficult',
				displayMode: 'buttons',
				rateValues: [1,2,3,4,5,6,7,8,9,10]
			}, 			
			{
				type: 'rating',
				name: 'likert_LD6',
				title: 'LD6 - Dealing with the ambiguity of language',
				description: 'description',
				minRateDescription: 'Extremely Easy',
				maxRateDescription: 'Extremely Difficult',
				displayMode: 'buttons',
				rateValues: [1,2,3,4,5,6,7,8,9,10]
			}, 			
			{
				type: 'rating',
				name: 'likert_LD7',
				title: 'LD7 - Coming up with my own accurate description',
				description: 'description',
				minRateDescription: 'Extremely Easy',
				maxRateDescription: 'Extremely Difficult',
				displayMode: 'buttons',
				rateValues: [1,2,3,4,5,6,7,8,9,10]
			}, 			
		]
	},    
    data: {
        collect: true, 
    },
    on_load: function() {
        // if ( userEnteredTid == 'wcr' ) {
        // 	hideQuestionByQRef('LD1n');
        // } else if ( userEnteredTid == 'ncr' ) {
        // 	hideQuestionByQRef('LD1w');
        // }
        if ( userEnteredTid == 'wcr' ) {
	        updateTextNodeByQRef('LD1', 'LD1 - Interpreting the rules provided by the AI');
        };
    }
};
timeline.push(partDTrial);




//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// part Y Trial initiates saving ////////////////////////////////////////////////////////
let part_Y_Trial = {
    type: jsPsychHtmlButtonResponse,
    stimulus: capText.part_Y_Text,
    choices: ['Finish'],
    on_load: function() {
        // Sign off information before finishing

    }
};
timeline.push(part_Y_Trial);





//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// results Trial executes saving ////////////////////////////////////////////////////////
let resultsTrial = {
    type: jsPsychHtmlKeyboardResponse,
    choices: ['NO KEYS'],
    async: false,
    stimulus: capText.waitForSaving,
    // on_start: function() { 
    //     // finalizeSession('NORMAL');  // function defined in data-save.js
    //     console.log('results trial started');
    //     }
    on_start: function () {
        console.log('results trial started');
        let prefix = 'ldt';
        let dataPipeExperimentId = 'FP1EmrkIikGE';
        let forceOSFSave = false;

        // Filter and retrieve results as CSV data
        let results = jsPsych.data
            .get()
            .filter({ collect: true })
            .ignore(['stimulus', 'trial_type', 'plugin_version', 'collect'])
            .csv();

        // Generate a participant ID based on the current timestamp
        let participantId = new Date().toISOString().replace(/T/, '-').replace(/\..+/, '').replace(/:/g, '-');

        // Dynamically determine if the experiment is currently running locally or on production
        let isLocalHost = window.location.href.includes('localhost');

        let destination = '/save';
        if (!isLocalHost || forceOSFSave) {
            destination = 'https://pipe.jspsych.org/api/data/';
        }

        // Send the results to our saving end point
        fetch(destination, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: '*/*',
            },
            body: JSON.stringify({
                experimentID: dataPipeExperimentId,
                filename: prefix + '-' + participantId + '.csv',
                data: results,
            }),
        }).then(data => {
            console.log(data);
            jsPsych.finishTrial();
        })
    }
} 
timeline.push(resultsTrial);




//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// debrief Trial logs data to console ///////////////////////////////////////////////////
let debriefTrial = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: capText.part_Z_Text,
    choices: ['NO KEYS'],
    on_start: function() {
        // Generate a current timestamp for the log
        let timestamp = new Date().toISOString().replace(/T/, '-').replace(/\..+/, '').replace(/:/g, '-');

    	let data = jsPsych.data
	    	.get()
	    	.filter({ collect: true}) 
	    	.ignore(['stimulus', 'trial_type', 'trial_index', 'plugin_version'])
	    	.csv();
        console.log(uid + '_' + tid + '_' + pid);
    	console.log(data);
    },
    on_load: function() {
        console.log('debrief trial loaded');
    }
};

timeline.push(debriefTrial);

jsPsych.run(timeline);

