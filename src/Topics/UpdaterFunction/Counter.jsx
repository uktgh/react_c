import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    const incrementCount = () => {
        /*
            - uses the current state to calculate the next state
            - set functions do not trigger an update
            - react batches together state updates for performance reasons
            - next state becomes the current state after an update
        */

        /* 
            i would like to increment count by one two times but we're still updating by one
            
            setCount(count + 1);
            setCount(count + 1);

            reason: we're using the current state of count to calculate the next state, after using
            a setter function this doesn't trigger an update, react batches together updates for performance
            reasons. you would imagine that after these functions we would update

            setCount(count + 1); -> update
            setCount(count + 1); -> update

            but that's not necessarily the case. using react we batch together the state updates. in reality
            it's going to look something like this:

            setCount(0 + 1);
            setCount(0 + 1);

            we're taking count (which is zero) adding one to it. in reality what we're doing is setting count to
            be one two separate times and then updating

            ex: this would be similar to me hitting the refresh button on my web browser two times. we've sent
            a bunch of commands to refresh the web browser but we may only end up refreshing once, not each time i 
            click the button (that's because our web browser has it's own event loop cycle)
        */


        /*
            - takes the pending state to calculate next state
            - react puts your updater function in a queue (waiting in line)
            - during the next reader, it will call them in the same order
        */
        setCount(prevCount => count + 1); 
        setCount(prevCount => count + 1);
    };

    const decrementCount = () => {
        if (count > 0) {
            setCount(prevCount => count - 1);
            setCount(prevCount => count - 1);
        }
    };

    const resetCount = () => {
        setCount(0);
    }

    return (
        <div className="counter-container">
            <p className="counter-display">Count: {count}</p>
            <button className="counter-button" onClick={incrementCount}>Increment</button>
            <button className="counter-button" onClick={decrementCount}>Decrement</button>
            <button className="counter-button" onClick={resetCount}>Reset</button>
        </div>
    );
}

export default Counter;