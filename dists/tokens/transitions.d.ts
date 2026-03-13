export declare const transitionTokens: {
    duration: {
        shortest: number;
        shorter: number;
        short: number;
        standard: number;
        complex: number;
        enteringScreen: number;
        leavingScreen: number;
    };
    easing: {
        easeInOut: string;
        easeOut: string;
        easeIn: string;
        sharp: string;
    };
    create: {
        all: string;
        opacity: string;
        transform: string;
        color: string;
        backgroundColor: string;
        boxShadow: string;
        border: string;
    };
};
export type TransitionTokens = typeof transitionTokens;
