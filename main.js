
const getElement = (target, targetFrom=false) => {
	if(targetFrom){
		return targetFrom.querySelector(target);
	}

	return document.querySelector(target);

}


const getElements = (target, targetFrom=false) => {

	if(targetFrom){
		return [...targetFrom.querySelectorAll(target)];
	}

	return [...document.querySelectorAll(target)];

}


const hasClass = (el, _className="active") => {

	if(el.classList.contains(_className)){
		return true;
	}

	return false;
}

const removeClass = (el, _className="active") => {
	if(el && hasClass(el, _className)){
		el.classList.remove(_className);
		return;
	}
	return false;

}


const addClass = (el, _className="active") => {
	if(el && !hasClass(el, _className)){
		el.classList.add(_className)
		return;
	}
	return false;
}

const getElementById = (target, targetFrom=false) => {

	if(targetFrom){
		return targetFrom.getElementById(target);
	}

	return document.getElementById(target);

}

const onClick = (target, callback) =>{

	return handleEvent(target, clickEvent, callback);

}

const getAttribute = (element, attr, isReturnValue) => {
	if(element && element.attributes && element.attributes[attr]){
		return isReturnValue ? element.attributes[attr].value : element.attributes[attr];
	}
	return false;

}


clickEvent = (function() {
	if ('ontouchstart' in document.documentElement === true)
		return 'touchstart';
	else{
		return 'click';
	}
})();


function clog(msg) {
    return console.log(msg);
}



function sendGoal(goalName, goalEventType){
    googleEventCategory = '';
    googleGoalAction = '';
    

    goalsTypes = {

        'goalsend':{
            'goalEvent': 'goalsend',
            'goalAction': 'click',              
        },
        'form':{
            'goalEvent': 'form',
            'goalAction': 'submit',         
        },
        'link':{
            'goalEvent': 'link',
            'goalAction': 'click',          
        },

    };

    goals = goalName.split(';');

    goals.forEach(goal => {
        if(!goal || !goalsTypes[goalEventType] || goalsTypes[goalEventType] === undefined){
            if(!goal){
                clog(`There is no target value "${ goal }"`);
            }
            clog(`There are no such types of goals "${ goalEventType }"`);
            return false;
        }
        
        googleEventCategory = goalsTypes[goalEventType].goalEvent;
        googleGoalAction = goalsTypes[goalEventType].goalAction;
        
        try{
            ym(95409861, 'reachGoal', goal);
            clog(`Target with such id sent! ${ goal } в яндекс ${ goal }`);
        }
        catch(e){
            clog('There is no such goal in Yandex Metrica!');
        }
        try{
            gtag('event', googleGoalAction,{ 'event_category':googleEventCategory, 'event_label':goal })
            clog(`Target with such id sent! ${ goal } в гугл ${ goal }`);
        }
        catch(e){
            clog('There is no such goal in Google Analytics!');
        }           
        
    })            

}




function copyClasses(copyFrom, copyTo, excludes = []) {
	for (const cls of copyFrom.classList) {
		let shouldExclude = false;

		for (const exclude of excludes) {
			const { classToDelete, isContains } = exclude;

			if (
				(isContains && cls.includes(classToDelete)) ||
				(!isContains && cls === classToDelete)
			) {
				shouldExclude = true;
				break;
			}
		}

		if (!shouldExclude) {
			copyTo.classList.add(cls);
		}
	}
}



function copyStyles(sourceNode, targetNode, copyMode='cmp', display='block'){
	if(copyMode == 'cmp'){
		const computedStyle = window.getComputedStyle(sourceNode);
		Array.from(computedStyle).forEach(key => targetNode.style.setProperty(key, computedStyle.getPropertyValue(key), computedStyle.getPropertyPriority(key)))
		targetNode.style.display = display;
		return true;
	}
	targetNode.style.display = display;
	return targetNode.setAttribute('style', sourceNode.getAttribute('style'));
}


function wrapShowableElement(toWrapSelector, wrapParentClass, removeLastN){
	let showableElements = getElements(toWrapSelector);
	if(showableElements.length > 0){
		for(const showableElement of showableElements){
			btnParent = document.createElement('button');
			addClass(btnParent, wrapParentClass);
			//copyClasses(showableElement, btnParent);
			
			copyClasses(showableElement, btnParent, [{classToDelete: 'show-', isContains: true}]);
			showableElement.style.display = 'none';

			phnItself = showableElement.textContent.replace(/\s+/g, '');
			modifiedPhn = phnItself.slice(0, removeLastN) + '... show';

			btnParent.innerHTML = showableElement.outerHTML;

			
			btnParent.innerHTML = showableElement.outerHTML;

			btnChildParent = document.createElement('span');
			addClass(btnChildParent, 'hidden-divide');
			
			svg = getElement('.elementor-icon-list-icon', btnParent);
			if(svg){
    			btnChildParent.appendChild(svg.cloneNode(true));
			}
						
			
			btnChild = document.createElement('span');
			
			
			
			copyStyles(showableElement, btnChild);
			copyClasses(showableElement, btnParent, [{classToDelete: 'show-', isContains: true}]);
			addClass(btnChild, 'hoverable');
			addClass(btnChild, 'show-element-child');
			btnChild.textContent = modifiedPhn;
			btnChildParent.appendChild(btnChild);
			btnParent.innerHTML += btnChildParent.outerHTML;
			showableElement.outerHTML = btnParent.outerHTML;
		}

	}	
}




const handleHideElements = (e, goalName, remCLass, displayBlockStyle='block') => {
    
    if(!hasClass(e.currentTarget, 'modified')){
		sendGoal(goalName, 'goalsend');

		e.currentTarget.removeEventListener(clickEvent, handleHideElements);

		chld = getElement('.show-element-child', e.currentTarget);

		if(chld){
			chld.remove();
		}

		mainChld = getElement(`a.${remCLass}`, e.currentTarget);
		if(mainChld){
			removeClass(mainChld, remCLass);
			mainChld.style.display = displayBlockStyle;
		}
        addClass(e.currentTarget, 'modified');            
    }


};



rawPhones = Array.from(document.querySelectorAll('a[href^="tel:"]'))
    .filter(el => !el.closest('.ntt'));

rawEmails = Array.from(document.querySelectorAll('a[href^="mailto:"]'))
    .filter(el => !el.closest('.ntt'));
    

for(const rawPhone of rawPhones){
	if(hasClass(rawPhone, 'ntt')){
		continue;
	}	
    addClass(rawPhone, 'show-phone');
}

for(const rawEmail of rawEmails){
	if(hasClass(rawEmail, 'ntt')){
		continue;
	}	
    addClass(rawEmail, 'show-email');
}

wrapShowableElement('.show-phone', 'display-phone', -2);
wrapShowableElement('.show-wp', 'display-wp', -2);
wrapShowableElement('.show-email', 'display-email', -7);


showableElementsList = [
	{
		els: getElements('.display-phone'),
		goal: 'goal__show_phone_goal',
		remCLass: 'show-phone',
		remBlockDisplayType: 'flex'
	},{
		els: getElements('.display-wp'),
		goal: 'goal__show_wp_goal',
		remCLass: 'show-wp',
		remBlockDisplayType: 'flex'
	},{
		els: getElements('.display-email'),
		goal: 'goal__show_email_goal',
		remCLass: 'show-email',
		remBlockDisplayType: 'flex'
	}
];



if(showableElementsList){
	for(const showableElementItem of showableElementsList){
		if(showableElementItem.els && showableElementItem.els.length > 0){
			for(let item in showableElementItem.els){
				showableElementItem.els[item].addEventListener(clickEvent, e => handleHideElements(e, showableElementItem.goal, showableElementItem.remCLass, showableElementItem.remBlockDisplayType));
			}
		}
	}
}
    