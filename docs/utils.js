
function setFavicon() {
    const fav = document.getElementById('favicon');

    if (window.location.hostname === 'localhost') {
        fav.setAttribute('href', 'img/S-icon-grey.png');
    } else {
        fav.setAttribute('href', 'img/S-icon-16.png');
    }    
};

function boo() {
	console.log('boo function called');
};

function showStudyArm(userEnteredTid) {
    // select div to be augmented
    parentDiv = document.querySelector('.jspsych-content-wrapper');

    // create child elements
    let studyArmDiv = document.createElement('div');
    let studyArmSpan = document.createElement('span');
    let studyArmPara = document.createElement('p');

    // set element ids
    studyArmDiv.id = 'study-arm-div';
    studyArmSpan.classList.add('study-arm-span')

    // set text in paragraph and nest elements into parent as first child
    studyArmPara.innerHTML = userEnteredTid;
    studyArmSpan.appendChild(studyArmPara);
    studyArmDiv.appendChild(studyArmSpan);
    parentDiv.insertBefore(studyArmDiv, parentDiv.children[0]);
};


// function hideLikertQuestionByQRef(QRef) {
//     // must be a Likert QRef
//     if ( QRef.slice(0,1).trim() == 'L' ) {
//         let QDivs = getQuestionDivsByQRef(QRef);
//         console.log('Divs', QDivs);
//         console.log('hiding', QRef);
//         QDivs.forEach(e => {
//             e.classList.add('hidden');
//         })
//     }
// };

// function getQuestionDivsByQRef(QRef) {
//     let divsArray = [];
//     let QEls = document.querySelectorAll('.sd-question_header');
//     let QElsArray = [...QEls]; // NodeList to Array
//     QElsArray.forEach(e => {
//         if ( e.innerText.slice(0,4).trim() == QRef ) {
            
//         }
//     })
// }


function updateTextNodeByQRef(QRef, new_string) {
    let QEls = document.querySelectorAll('.sd-question__header');
    let QElsArray = [...QEls];  // NodeList to Array
    QElsArray.forEach(e => {
        if ( e.innerText.slice(0,4).trim() == QRef ) {
            // get text node
            let spanEls = Array.from(e.getElementsByTagName('span'));  // ensure Array (rather than HTMLCollection) result
            spanEls.forEach(e => {
                if ( e.innerText.slice(0,4).trim() == QRef ) {
                    e.innerText = new_string;
                    console.log('new text:', new_string);
                }
            })
        }
    })
};


function getCheckboxOptionsByQRef(QRef) {
    let divsArray = [];
    let QEls = document.querySelectorAll('.sd-question__header');
    let QElsArray = [...QEls]; // NodeList to Array
    QElsArray.forEach(e => {
        if ( e.innerText.slice(0,4).trim() == QRef ) {
            const ancestor = e.closest('.sd-row');
            divsArray.push(ancestor);
        };
    })
    console.log(divsArray.length, 'in divsArray', divsArray);
    return divsArray;
}


function getControlByTitle(title) {
    // console.log('----------------\n\n');
    let divEls = document.querySelectorAll('.sd-title');
    let el = null;
    divEls.forEach(e => {
        if ( e.innerText == title ) {
            // console.log('e', e);
            // console.log('e.textContent', e.textContent);
            el = e;
        }
    })
    return el;
}



function getRadioOptionByTitleAndValue(title, option_value) {
    // console.log('----------------\n\n');
    let titleEl = getControlByTitle(title);
    let el = null;
    const ancestorQuestion = titleEl.closest('.sd-question');
    // console.log('ancestorQuestion', ancestorQuestion);
    const radioEls = ancestorQuestion.querySelectorAll('input[type="radio"]');
    // console.log('radioChildren', radioEls);
    radioEls.forEach(e => {
        if ( e.value == option_value ) {
            // console.log('e', e);
            el = e;
        }
    })
    return el;
}


function updateProbesOnRadioChange(title, option_value) {
    let btnOptn = getRadioOptionByTitleAndValue(title, option_value);
    let QRef = title.slice(0,4).trim();
    let probesTitle = QRef + ' Probes';

        btnOptn.addEventListener("click", () => {
            if (btnOptn.checked) {
                // console.log('btnOptn.value', btnOptn.value);
                waitForElement(probesTitle).then((element) => {
                    // console.log('element exists', element);
                    updateCheckboxOptionsByRadioTitle(title);
                });
            } else {
                console.log('not checked');
            }
                });
}


function waitForElement(title) {
    return new Promise((resolve) => {
        const interval = setInterval(() => {
            // const element = document.querySelector(selector);
            const element = getControlByTitle(title);
            if (element) {
                clearInterval(interval);
                resolve(element);
            }
        }, 100);
    });
}


function updateCheckboxOptionsByRadioTitle(title) {
    // console.log('bee');
    console.log('----------------\n\n');
    let QRef = title.slice(0,4).trim();
    let checkboxTitle = QRef + ' Probes';
    let titleEl = getControlByTitle(checkboxTitle);
    let el = null;
    const ancestorQuestion = titleEl.closest('.sd-question');
    const checkboxEls = ancestorQuestion.querySelectorAll('input[type="checkbox"]');
    checkboxEls.forEach(e => {
        // console.log('e.innerText', e.innerText);
        if ( e.value.slice(0,5).trim() == '[AI]' ) {
            let ancestorEl = e.closest('.sd-item');
            if ( userEnteredTid == 'ncr' ) {
                ancestorEl.classList.add('hidden');
                // console.log('hiding option values:', e.value);
            }
        } else if ( e.value.slice(0,5).trim() == '[ncr]' ) {
            let ancestorEl = e.closest('.sd-item');
            if ( userEnteredTid == 'wcr' ) {
                ancestorEl.classList.add('hidden');
            }
        }
    })
    // console.log('boo');    
}


function addLikertStyles() {
    const radioDivs = document.querySelectorAll('.sd-rating');
    const fieldSet = radioDivs[0].firstChild;
    const lkertEls = fieldSet.querySelectorAll('input[type="radio"]');
    console.log('lkertEls', lkertEls);
    // console.log('fieldSet', fieldSet);
    // console.log('radioDivs', radioDivs);

    radioDivs.forEach(rDiv => {
        rDiv.classList.add('likert-scale');
        let lkrtEls = rDiv.querySelectorAll('input[type="radio"]');
        lkrtEls.forEach(e => {
            e.classList.add('sd-rating__item');
        })
    })
}
