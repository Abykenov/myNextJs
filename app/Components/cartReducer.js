// Reducer — управляет изменением количества товаров

export function cartReducer(state, action) {
    switch (action.type) {
        case "add":
            return {
                count: state.count + 1
            };

        case "remove":
            return {
                count: Math.max(0, state.count - 1)
            };

        case "reset":
            return {
                count: 0
            };

        default:
            return state;
    }
}
