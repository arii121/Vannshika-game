function press(key){
    Input._currentState[key] = true;
}

function release(key){
    Input._currentState[key] = false;
}