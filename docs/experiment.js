

let uid = 'bw1';
let tid = 'wcr';
let pid = 'pia';
let participantId = uid;
let dataPipeExperimentId = 'zz01';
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
timeline.push(welcomeTrial);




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
				isRequired: true,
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
				isRequired: true,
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
};
timeline.push(startTrial);



//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// part A Trial asks both Likert item and Open questions  ///////////////////////////////
/////////////////// part A Trial uses PAGES layout                         ///////////////////////////////

let partATrial = {
    type: jsPsychSurvey,
    min_width: "1100px",
  	survey_json: {
  		title: 'Main questionnaire',
  		completeText: 'Continue',
  		pageNextText: 'Continue',
  		pagePrevText: 'Previous',
  		pages: [
  			{
				////////////////////////////////////////////////////////////////////
				////////////////////////// page ////////////////////////////////////
  				name: 'page1',
				elements: [
					{
						type: 'html',
						html: '<h2>Section LA - General Impressions</h2>',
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
						rateValues: [1,2,3,4,5,6,7,8,9,10]
					}, 
					{
						type: 'rating',
						name: 'likert_A2',
						title: 'LA2 - I would estimate I got most of them right',
						description: 'ask the user to choose a level from the scale',
						minRateDescription: 'Strongly disagree',
						maxRateDescription: 'Strongly Agree',
						displayMode: 'buttons',
						rateValues: [1,2,3,4,5,6,7,8,9,10]
					}, 
					{
						type: 'rating',
						name: 'likert_A3',
						title: 'LA3 - The problems were quite challenging',
						description: '...an overall impression',
						minRateDescription: 'Strongly disagree',
						maxRateDescription: 'Strongly Agree',
						displayMode: 'buttons',
						rateValues: [1,2,3,4,5,6,7,8,9,10]
					}, 						
					{
						type: 'rating',
						name: 'likert_A4',
						title: 'LA4 - I probably got quite a few wrong',
						description: 'pick a level from the scale',
						minRateDescription: 'Strongly disagree',
						maxRateDescription: 'Strongly Agree',
						displayMode: 'buttons',
						rateValues: [1,2,3,4,5,6,7,8,9,10]
					}, 	
					{
						type: 'rating',
						name: 'likert_A5',
						title: 'LA5 - Assistance from an AI opinion would/did help',
						description: 'pick a level from the scale',
						minRateDescription: 'Strongly disagree',
						maxRateDescription: 'Strongly Agree',
						displayMode: 'buttons',
						rateValues: [1,2,3,4,5,6,7,8,9,10]
					}, 						
					{
						type: 'html',
						html: 'Note this last Likert item value before continuing - you will refer to it on the next page.',
						name: 'notSaved',
					},
				]


  			},
  			{
				////////////////////////////////////////////////////////////////////
				////////////////////////// page ////////////////////////////////////
  				name: 'page2',
  				elements: [

						////////////////////////////////////////////////////////////
						////////////////////////// section /////////////////////////
  					{
  						type: 'html',
  						html: `
  							<h2>Section OA - Open Questions</h2>
  							<p>Responses will be transcribed. Use the controls here to indicate which probes are used.</p>
  							<p>Draw attention to the user's response to the previous likert item.</p>
  							`,
  					},
						////////////////////////// section /////////////////////////
						////////////////////////////////////////////////////////////

					{
						type: 'text',
						name: 'levelForLA5',
						title: 'Level from Likert A5 (rules would/did help)',
						maxlength: 10,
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
						title: "Probe OA1?", 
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
							'Would it be different if there were more/fewer suggestions? How?',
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
						html: 'OB2 - On the whole, what was it like for you doing these tasks?',
						description: 'guidance',
						// name: 'notSaved',
						// choices: [],
					},
					{
						type: 'radiogroup',
						title: "Probe OA2?", 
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
							<p>Probes OA2</p>
							<p>Here are all the tasks. Can you recall any positive or negative experiences?</p>
							<p>Are there any that come to mind? Can we look at them?</p>
							`,
						description: 'Show the full gallery and scroll left and right to show the set of thumbnails',
						visibleIf: '{probe_OA2_YN} = "Yes"',
						// name: 'notSaved',
						// choices: [],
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
  		]

	},    
    data: {
        collect: true, 
    },
    on_load: function() {
        setFavicon();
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
  		title: 'Main questionnaire',
  		completeText: 'Continue',
  		pageNextText: 'Continue',
  		pagePrevText: 'Previous',		
		pages: [
			{
				////////////////////////////////////////////////////////////////////
				////////////////////////// page ////////////////////////////////////
				name: 'page1',
				elements: [
						// --------------------------------------------------------
					{
						type: 'html',
						html: 'OB1 - Any harder than the rest?',
						description: 'guidance',
					},
					{
						type: 'radiogroup',
						title: "Probe OB1?", 
						name: 'probe_OB1_YN', 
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
						visibleIf: '{probe_OB1_YN} = "Yes"',
					},
					{
						type: 'text',
						name: 'TaskNosForOB1',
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
						title: "Probe OB2?", 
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
						name: 'TaskNosForOB2',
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
        setFavicon();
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






			
				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC1 - This is showing some you did relatively quickly</p>
				`,
			},
			{
				type: 'text',
				name: 'TaskNosForOC1',
				title: 'Task numbers for OC1 Min button sub-gallery',
				maxlength: 10,
			},  
			{
				type: 'radiogroup',
				title: "Probe OC1?", 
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
				description: 'description',
				name: 'OC1_probes',
				visibleIf: '{probe_OC1_YN} = "Yes"',
				choices: [
					'booboobooboo',
					'booboobooboo',
				],
				showOtherItem: true,
				required: true,			
			}



			
				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC2 - title</p>
					<p>subtitle</p>
				`,
			},
			{
				type: 'text',
				name: 'TaskNosForOC2',
				title: 'Task numbers for OC2 Max button sub-gallery (ignore timeouts - consider UQ)',
				maxlength: 10,
			},  
			{
				type: 'radiogroup',
				title: "Probe OC2?", 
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
				description: 'description',
				name: 'OC2_probes',
				visibleIf: '{probe_OC2_YN} = "Yes"',
				choices: [
					'booboobooboo',
					'booboobooboo',
				],
				showOtherItem: true,
				required: true,			
			}



			
				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC3 - title</p>
					<p>subtitle</p>
				`,
			},
			{
				type: 'radiogroup',
				title: "Probe OC3?", 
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
				description: 'description',
				name: 'OC3_probes',
				visibleIf: '{probe_OC3_YN} = "Yes"',
				choices: [
					'booboobooboo',
					'booboobooboo',
				],
				showOtherItem: true,
				required: true,			
			}



			
				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC4 - title</p>
					<p>subtitle</p>
				`,
			},
			{
				type: 'text',
				name: 'TaskNosForOC4',
				title: 'Task numbers for OC4 Skip button sub-gallery',
				maxlength: 10,
			},  
			{
				type: 'radiogroup',
				title: "Probe OC4?", 
				name: 'probe_OC4_YN', 
				choices: [
					'Yes',
					'No - NA',
					'No - already discussed',
				]
			},  
			{
				type: 'checkbox',
				title: 'OC4 Probes',
				description: 'description',
				name: 'OC4_probes',
				visibleIf: '{probe_OC4_YN} = "Yes"',
				choices: [
					'booboobooboo',
					'booboobooboo',
				],
				showOtherItem: true,
				required: true,			
			}



				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC5 - title</p>
					<p>subtitle</p>
				`,
			},
			{
				type: 'text',
				name: 'TaskNosForOC5',
				title: 'Task numbers for OC5 Timeout (Max) sub-gallery',
				maxlength: 10,
				visibleIf: '{probe_OC5_YN} = "Yes"',
			},  
			{
				type: 'radiogroup',
				title: "Probe OC5?", 
				name: 'probe_OC5_YN', 
				choices: [
					'Yes',
					'No - NA',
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
					'booboobooboo',
					'booboobooboo',
				],
				showOtherItem: true,
				required: true,			
			}


				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC6 - title</p>
					<p>subtitle</p>
				`,
			},
			{
				type: 'text',
				name: 'TaskNosForOC6',
				title: 'Task numbers for OC6 Hard button sub-gallery',
				maxlength: 10,
				visibleIf: '{probe_OC6_YN} = "Yes"',
			},  
			{
				type: 'radiogroup',
				title: "Probe OC6?", 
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
				description: 'description',
				name: 'OC6_probes',
				visibleIf: '{probe_OC6_YN} = "Yes"',
				choices: [
					'booboobooboo',
					'booboobooboo',
				],
				showOtherItem: true,
				required: true,			
			}



				// --------------------------------------------------------
			{
				type: 'html',
				html: `
					<p>OC7 - title</p>
					<p>subtitle</p>
				`,
			},
			{
				type: 'radiogroup',
				title: "Probe OC7?", 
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
				description: 'description',
				name: 'OC7_probes',
				visibleIf: '{probe_OC7_YN} = "Yes"',
				choices: [
					'booboobooboo',
					'booboobooboo',
				],
				showOtherItem: true,
				required: true,			
			}





		]
	}
}

//////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////// part D Trial asks Likert item questions //////////////////////////////////////////////
let partDTrial = {
    type: jsPsychSurvey,
    min_width: "1100px",
  	survey_json: {
		elements: [
			{
				type: 'rating',
				name: 'likert_LD1n',
				title: 'LD1n - Coming up with ideas for possible rules',
				// description: 'descr.',
				minRateDescription: 'Extremely Easy',
				maxRateDescription: 'Extremely Difficult',
				displayMode: 'buttons',
				rateValues: [1,2,3,4,5,6,7,8,9,10]
			}, 
			{
				type: 'rating',
				name: 'likert_LD1w',
				title: 'LD1w - Interpreting the rules provided by the AI',
				// description: 'descr.',
				minRateDescription: 'Extremely Easy',
				maxRateDescription: 'Extremely Difficult',
				displayMode: 'buttons',
				rateValues: [1,2,3,4,5,6,7,8,9,10]
			}, 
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
        setFavicon();
    },
};
timeline.push(partCTrial);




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

