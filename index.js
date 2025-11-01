const { createStore } = require('redux');

// --- 1. Define Action Types (Constants) ---
// Helps prevent typos by using variables instead of raw strings.
const UPDATE_USERNAME = 'UPDATE_USERNAME';
const ADD_TO_CART = 'ADD_TO_CART';
const REMOVE_FROM_CART = 'REMOVE_FROM_CART';

// --- 2. Create Action Creators (Functions that return actions) ---
// These functions create the "messages" we send to the reducer.
const updateUsername = (username) => ({
    type: UPDATE_USERNAME,
    payload: username,
});

const addToCart = (item, quantity) => ({
    type: ADD_TO_CART,
    payload: { item, quantity },
});

const removeFromCart = (item) => ({
    type: REMOVE_FROM_CART,
    payload: { item },
});


// --- 3. Define the Initial State ---
// This is the starting state of our application.
const initialState = {
    user: {
        username: 'Guest',
        isLoggedIn: false,
    },
    cart: {
        items: [],
        total: 0,
    },
};

// --- 4. Create the Reducer ---
// A pure function that takes the current state and an action, and returns the new state.
// It NEVER modifies the original state; it always returns a new object.
const rootReducer = (state = initialState, action) => {
    switch (action.type) {
        case UPDATE_USERNAME:
            return {
                ...state, // Copy existing state
                user: {   // Overwrite the 'user' part
                    ...state.user, // Copy existing user properties
                    username: action.payload, // Update the username
                    isLoggedIn: true,
                },
            };

        case ADD_TO_CART:
            return {
                ...state,
                cart: {
                    ...state.cart,
                    items: [...state.cart.items, action.payload.item], // Add new item to array
                    total: state.cart.total + action.payload.quantity,
                },
            };

        case REMOVE_FROM_CART:
            return {
                ...state,
                cart: {
                    ...state.cart,
                    // Filter out the item to be removed
                    items: state.cart.items.filter(item => item !== action.payload.item),
                    total: state.cart.total - 1, // simplified for this example
                },
            };

        default:
            return state; // If action is unknown, return the current state
    }
};


// --- 5. Create the Store & Run the Experiment ---
const store = createStore(rootReducer);

// Log the initial state
console.log('Initial State:', store.getState());

// Subscribe to changes. This function will run every time the state is updated.
store.subscribe(() => {
    console.log('State Updated!', store.getState());
});

// Dispatch actions to update the state
console.log('\n--- Dispatching Actions ---');
store.dispatch(updateUsername('Alice'));
store.dispatch(addToCart('Laptop', 1));
store.dispatch(addToCart('Mouse', 1));
store.dispatch(removeFromCart('Laptop'));