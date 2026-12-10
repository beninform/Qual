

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
timeline.push(welcomeTrial);


/////////////////// Start Trial captures participant id, investigator and comms method ///////////////////

let startTrial = {
    type: jsPsychSurvey,
    // min_width: "1100px",
	survey_json: captureJson1.survey_json,    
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

        // document.removeEventListener('keydown', window.tabToggleListener);
    }

};
timeline.push(startTrial);


/////////////////// part A Trial asks both Likert item and Open questions  ///////////////////////////////

let partATrial = {
    type: jsPsychSurvey,
    min_width: "1100px",
    survey_json: jsonA.survey_json,
    data: {
        collect: true, 
    },
    on_load: function() {
        showStudyArm(userEnteredTid);
        if ( userEnteredTid == 'wcr' ) {
	        updateTextNodeByQRef('LA5', 'LA5 - Assistance from AI suggestions helped');
	        updateProbesOnRadioChange('OA1 probe further?', 'Yes');
        };
    },
};
timeline.push(partATrial);


/////////////////// part B Trial asks only Open (checkbox) questions /////////////////////////////////////

let partBTrial = {
    type: jsPsychSurvey,
    min_width: "1100px",
	survey_json: jsonB.survey_json,    
    data: {
        collect: true, 
    },
    on_load: function() {
        console.log('on load B');
    },
};
timeline.push(partBTrial);


/////////////////// part C Trial asks Open (checkbox) questions //////////////////////////////////////////

let partCTrial = {
    type: jsPsychSurvey,
    // min_width: "1100px",
  	survey_json: jsonC.survey_json,
    data: {
        collect: true, 
    },
    on_load: function() {
        console.log('on load C');
        updateProbesOnRadioChange('OC1 probe further?', 'Yes');
        updateProbesOnRadioChange('OC2 probe further?', 'Yes');
        updateProbesOnRadioChange('OC5 probe further?', 'Yes');
        updateProbesOnRadioChange('OC6 probe further?', 'Yes');
        updateProbesOnRadioChange('OC7 probe further?', 'Yes');
    },	
}
timeline.push(partCTrial);


/////////////////// part D Trial asks Likert item questions //////////////////////////////////////////////

let partDTrial = {
    type: jsPsychSurvey,
    min_width: "1100px",
  	survey_json: jsonD.survey_json,    
    data: {
        collect: true, 
    },
    on_load: function() {
        if ( userEnteredTid == 'wcr' ) {
	        updateTextNodeByQRef('LD1', 'LD1 - Interpreting the rules provided by the AI');
        };
    }
};
timeline.push(partDTrial);


/////////////////// part Y Trial shows msg and initiates results trial (saving) ////////////////////////////////////////////////////////

let part_Y_Trial = {
    type: jsPsychHtmlButtonResponse,
    stimulus: capText.part_Y_Text,
    choices: ['Finish'],
    on_load: function() {
        // Sign off information before finishing

    }
};
timeline.push(part_Y_Trial);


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

