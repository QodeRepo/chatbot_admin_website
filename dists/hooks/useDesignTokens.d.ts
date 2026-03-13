import { designTokens } from '../tokens';
/**
 * Custom hook to access design tokens
 * Provides access to both MUI theme and design tokens
 */
export declare const useDesignTokens: () => {
    tokens: {
        readonly colors: {
            primary: {
                50: string;
                100: string;
                200: string;
                300: string;
                400: string;
                500: string;
                600: string;
                700: string;
                800: string;
                900: string;
                main: string;
                light: string;
                dark: string;
                contrastText: string;
            };
            secondary: {
                50: string;
                100: string;
                200: string;
                300: string;
                400: string;
                500: string;
                600: string;
                700: string;
                800: string;
                900: string;
                main: string;
                light: string;
                dark: string;
                contrastText: string;
            };
            success: {
                50: string;
                100: string;
                200: string;
                300: string;
                400: string;
                500: string;
                600: string;
                700: string;
                800: string;
                900: string;
                main: string;
                light: string;
                dark: string;
                contrastText: string;
            };
            error: {
                50: string;
                100: string;
                200: string;
                300: string;
                400: string;
                500: string;
                600: string;
                700: string;
                800: string;
                900: string;
                main: string;
                light: string;
                dark: string;
                contrastText: string;
            };
            warning: {
                50: string;
                100: string;
                200: string;
                300: string;
                400: string;
                500: string;
                600: string;
                700: string;
                800: string;
                900: string;
                main: string;
                light: string;
                dark: string;
                contrastText: string;
            };
            info: {
                50: string;
                100: string;
                200: string;
                300: string;
                400: string;
                500: string;
                600: string;
                700: string;
                800: string;
                900: string;
                main: string;
                light: string;
                dark: string;
                contrastText: string;
            };
            grey: {
                50: string;
                100: string;
                200: string;
                300: string;
                400: string;
                500: string;
                600: string;
                700: string;
                800: string;
                900: string;
                A100: string;
                A200: string;
                A400: string;
                A700: string;
            };
            common: {
                black: string;
                white: string;
            };
            background: {
                light: {
                    default: string;
                    paper: string;
                    paperElevated: string;
                };
                dark: {
                    default: string;
                    paper: string;
                    paperElevated: string;
                };
            };
            text: {
                light: {
                    primary: string;
                    secondary: string;
                    disabled: string;
                    hint: string;
                };
                dark: {
                    primary: string;
                    secondary: string;
                    disabled: string;
                    hint: string;
                };
            };
            divider: {
                light: string;
                dark: string;
            };
            action: {
                light: {
                    active: string;
                    hover: string;
                    hoverOpacity: number;
                    selected: string;
                    selectedOpacity: number;
                    disabled: string;
                    disabledBackground: string;
                    disabledOpacity: number;
                    focus: string;
                    focusOpacity: number;
                    activatedOpacity: number;
                };
                dark: {
                    active: string;
                    hover: string;
                    hoverOpacity: number;
                    selected: string;
                    selectedOpacity: number;
                    disabled: string;
                    disabledBackground: string;
                    disabledOpacity: number;
                    focus: string;
                    focusOpacity: number;
                    activatedOpacity: number;
                };
            };
        };
        readonly spacing: {
            baseUnit: number;
            scale: {
                0: number;
                0.5: number;
                1: number;
                1.5: number;
                2: number;
                2.5: number;
                3: number;
                3.5: number;
                4: number;
                5: number;
                6: number;
                7: number;
                8: number;
                9: number;
                10: number;
                12: number;
                16: number;
                20: number;
                24: number;
                32: number;
            };
            named: {
                xxs: number;
                xs: number;
                sm: number;
                md: number;
                lg: number;
                xl: number;
                xxl: number;
                xxxl: number;
            };
            component: {
                padding: {
                    button: {
                        small: string;
                        medium: string;
                        large: string;
                    };
                    input: {
                        small: string;
                        medium: string;
                        large: string;
                    };
                    card: {
                        default: number;
                        dense: number;
                        comfortable: number;
                    };
                    dialog: {
                        default: number;
                        dense: number;
                    };
                };
                margin: {
                    section: number;
                    subsection: number;
                    element: number;
                };
                gap: {
                    tight: number;
                    normal: number;
                    relaxed: number;
                    loose: number;
                };
            };
        };
        readonly typography: {
            fontFamily: {
                primary: string;
                secondary: string;
                monospace: string;
                code: string;
            };
            fontWeight: {
                light: number;
                regular: number;
                medium: number;
                semiBold: number;
                bold: number;
                extraBold: number;
            };
            fontSize: {
                xs: number;
                sm: number;
                base: number;
                md: number;
                lg: number;
                xl: number;
                '2xl': number;
                '3xl': number;
                '4xl': number;
                '5xl': number;
                '6xl': number;
                '7xl': number;
                '8xl': number;
            };
            lineHeight: {
                none: number;
                tight: number;
                snug: number;
                normal: number;
                relaxed: number;
                loose: number;
            };
            letterSpacing: {
                tighter: string;
                tight: string;
                normal: string;
                wide: string;
                wider: string;
                widest: string;
            };
            variants: {
                h1: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                h2: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                h3: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                h4: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                h5: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                h6: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                subtitle1: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                subtitle2: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                body1: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                body2: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                button: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                    textTransform: "uppercase";
                };
                caption: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                };
                overline: {
                    fontSize: number;
                    fontWeight: number;
                    lineHeight: number;
                    letterSpacing: string;
                    textTransform: "uppercase";
                };
            };
        };
        readonly borders: {
            width: {
                none: number;
                thin: number;
                medium: number;
                thick: number;
                extraThick: number;
            };
            radius: {
                none: number;
                xs: number;
                sm: number;
                md: number;
                lg: number;
                xl: number;
                '2xl': number;
                '3xl': number;
                full: number;
                circle: string;
            };
            style: {
                none: string;
                solid: string;
                dashed: string;
                dotted: string;
            };
            component: {
                button: {
                    radius: number;
                    width: number;
                };
                input: {
                    radius: number;
                    width: number;
                    focusWidth: number;
                };
                card: {
                    radius: number;
                    width: number;
                };
                dialog: {
                    radius: number;
                    width: number;
                };
                chip: {
                    radius: number;
                    width: number;
                };
            };
        };
        readonly shadows: {
            elevation: {
                0: string;
                1: string;
                2: string;
                3: string;
                4: string;
                5: string;
                6: string;
                7: string;
                8: string;
                9: string;
                10: string;
                11: string;
                12: string;
                13: string;
                14: string;
                15: string;
                16: string;
                17: string;
                18: string;
                19: string;
                20: string;
                21: string;
                22: string;
                23: string;
                24: string;
            };
            named: {
                none: string;
                sm: string;
                base: string;
                md: string;
                lg: string;
                xl: string;
                '2xl': string;
                inner: string;
            };
            component: {
                button: {
                    rest: string;
                    hover: string;
                    active: string;
                };
                card: {
                    default: string;
                    hover: string;
                };
                dialog: {
                    default: string;
                };
                dropdown: {
                    default: string;
                };
            };
        };
        readonly transitions: {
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
        readonly breakpoints: {
            values: {
                xs: number;
                sm: number;
                md: number;
                lg: number;
                xl: number;
            };
            container: {
                xs: number;
                sm: number;
                md: number;
                lg: number;
                xl: number;
            };
            up: {
                xs: string;
                sm: string;
                md: string;
                lg: string;
                xl: string;
            };
            down: {
                xs: string;
                sm: string;
                md: string;
                lg: string;
                xl: string;
            };
            between: {
                'xs-sm': string;
                'sm-md': string;
                'md-lg': string;
                'lg-xl': string;
            };
        };
        readonly zIndex: {
            mobileStepper: number;
            fab: number;
            speedDial: number;
            appBar: number;
            drawer: number;
            modal: number;
            snackbar: number;
            tooltip: number;
            base: number;
            dropdown: number;
            sticky: number;
            fixed: number;
            modalBackdrop: number;
            modalForeground: number;
            popover: number;
            overlay: number;
            max: number;
        };
    };
    colors: {
        primary: {
            50: string;
            100: string;
            200: string;
            300: string;
            400: string;
            500: string;
            600: string;
            700: string;
            800: string;
            900: string;
            main: string;
            light: string;
            dark: string;
            contrastText: string;
        };
        secondary: {
            50: string;
            100: string;
            200: string;
            300: string;
            400: string;
            500: string;
            600: string;
            700: string;
            800: string;
            900: string;
            main: string;
            light: string;
            dark: string;
            contrastText: string;
        };
        success: {
            50: string;
            100: string;
            200: string;
            300: string;
            400: string;
            500: string;
            600: string;
            700: string;
            800: string;
            900: string;
            main: string;
            light: string;
            dark: string;
            contrastText: string;
        };
        error: {
            50: string;
            100: string;
            200: string;
            300: string;
            400: string;
            500: string;
            600: string;
            700: string;
            800: string;
            900: string;
            main: string;
            light: string;
            dark: string;
            contrastText: string;
        };
        warning: {
            50: string;
            100: string;
            200: string;
            300: string;
            400: string;
            500: string;
            600: string;
            700: string;
            800: string;
            900: string;
            main: string;
            light: string;
            dark: string;
            contrastText: string;
        };
        info: {
            50: string;
            100: string;
            200: string;
            300: string;
            400: string;
            500: string;
            600: string;
            700: string;
            800: string;
            900: string;
            main: string;
            light: string;
            dark: string;
            contrastText: string;
        };
        grey: {
            50: string;
            100: string;
            200: string;
            300: string;
            400: string;
            500: string;
            600: string;
            700: string;
            800: string;
            900: string;
            A100: string;
            A200: string;
            A400: string;
            A700: string;
        };
        common: {
            black: string;
            white: string;
        };
        background: {
            light: {
                default: string;
                paper: string;
                paperElevated: string;
            };
            dark: {
                default: string;
                paper: string;
                paperElevated: string;
            };
        };
        text: {
            light: {
                primary: string;
                secondary: string;
                disabled: string;
                hint: string;
            };
            dark: {
                primary: string;
                secondary: string;
                disabled: string;
                hint: string;
            };
        };
        divider: {
            light: string;
            dark: string;
        };
        action: {
            light: {
                active: string;
                hover: string;
                hoverOpacity: number;
                selected: string;
                selectedOpacity: number;
                disabled: string;
                disabledBackground: string;
                disabledOpacity: number;
                focus: string;
                focusOpacity: number;
                activatedOpacity: number;
            };
            dark: {
                active: string;
                hover: string;
                hoverOpacity: number;
                selected: string;
                selectedOpacity: number;
                disabled: string;
                disabledBackground: string;
                disabledOpacity: number;
                focus: string;
                focusOpacity: number;
                activatedOpacity: number;
            };
        };
    };
    spacing: {
        baseUnit: number;
        scale: {
            0: number;
            0.5: number;
            1: number;
            1.5: number;
            2: number;
            2.5: number;
            3: number;
            3.5: number;
            4: number;
            5: number;
            6: number;
            7: number;
            8: number;
            9: number;
            10: number;
            12: number;
            16: number;
            20: number;
            24: number;
            32: number;
        };
        named: {
            xxs: number;
            xs: number;
            sm: number;
            md: number;
            lg: number;
            xl: number;
            xxl: number;
            xxxl: number;
        };
        component: {
            padding: {
                button: {
                    small: string;
                    medium: string;
                    large: string;
                };
                input: {
                    small: string;
                    medium: string;
                    large: string;
                };
                card: {
                    default: number;
                    dense: number;
                    comfortable: number;
                };
                dialog: {
                    default: number;
                    dense: number;
                };
            };
            margin: {
                section: number;
                subsection: number;
                element: number;
            };
            gap: {
                tight: number;
                normal: number;
                relaxed: number;
                loose: number;
            };
        };
    };
    typography: {
        fontFamily: {
            primary: string;
            secondary: string;
            monospace: string;
            code: string;
        };
        fontWeight: {
            light: number;
            regular: number;
            medium: number;
            semiBold: number;
            bold: number;
            extraBold: number;
        };
        fontSize: {
            xs: number;
            sm: number;
            base: number;
            md: number;
            lg: number;
            xl: number;
            '2xl': number;
            '3xl': number;
            '4xl': number;
            '5xl': number;
            '6xl': number;
            '7xl': number;
            '8xl': number;
        };
        lineHeight: {
            none: number;
            tight: number;
            snug: number;
            normal: number;
            relaxed: number;
            loose: number;
        };
        letterSpacing: {
            tighter: string;
            tight: string;
            normal: string;
            wide: string;
            wider: string;
            widest: string;
        };
        variants: {
            h1: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            h2: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            h3: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            h4: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            h5: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            h6: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            subtitle1: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            subtitle2: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            body1: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            body2: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            button: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
                textTransform: "uppercase";
            };
            caption: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
            };
            overline: {
                fontSize: number;
                fontWeight: number;
                lineHeight: number;
                letterSpacing: string;
                textTransform: "uppercase";
            };
        };
    };
    borders: {
        width: {
            none: number;
            thin: number;
            medium: number;
            thick: number;
            extraThick: number;
        };
        radius: {
            none: number;
            xs: number;
            sm: number;
            md: number;
            lg: number;
            xl: number;
            '2xl': number;
            '3xl': number;
            full: number;
            circle: string;
        };
        style: {
            none: string;
            solid: string;
            dashed: string;
            dotted: string;
        };
        component: {
            button: {
                radius: number;
                width: number;
            };
            input: {
                radius: number;
                width: number;
                focusWidth: number;
            };
            card: {
                radius: number;
                width: number;
            };
            dialog: {
                radius: number;
                width: number;
            };
            chip: {
                radius: number;
                width: number;
            };
        };
    };
    shadows: {
        elevation: {
            0: string;
            1: string;
            2: string;
            3: string;
            4: string;
            5: string;
            6: string;
            7: string;
            8: string;
            9: string;
            10: string;
            11: string;
            12: string;
            13: string;
            14: string;
            15: string;
            16: string;
            17: string;
            18: string;
            19: string;
            20: string;
            21: string;
            22: string;
            23: string;
            24: string;
        };
        named: {
            none: string;
            sm: string;
            base: string;
            md: string;
            lg: string;
            xl: string;
            '2xl': string;
            inner: string;
        };
        component: {
            button: {
                rest: string;
                hover: string;
                active: string;
            };
            card: {
                default: string;
                hover: string;
            };
            dialog: {
                default: string;
            };
            dropdown: {
                default: string;
            };
        };
    };
    transitions: {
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
    breakpoints: {
        values: {
            xs: number;
            sm: number;
            md: number;
            lg: number;
            xl: number;
        };
        container: {
            xs: number;
            sm: number;
            md: number;
            lg: number;
            xl: number;
        };
        up: {
            xs: string;
            sm: string;
            md: string;
            lg: string;
            xl: string;
        };
        down: {
            xs: string;
            sm: string;
            md: string;
            lg: string;
            xl: string;
        };
        between: {
            'xs-sm': string;
            'sm-md': string;
            'md-lg': string;
            'lg-xl': string;
        };
    };
    zIndex: {
        mobileStepper: number;
        fab: number;
        speedDial: number;
        appBar: number;
        drawer: number;
        modal: number;
        snackbar: number;
        tooltip: number;
        base: number;
        dropdown: number;
        sticky: number;
        fixed: number;
        modalBackdrop: number;
        modalForeground: number;
        popover: number;
        overlay: number;
        max: number;
    };
    theme: import('@mui/material').Theme;
};
/**
 * Helper to get spacing value
 * @param multiplier - Multiplier of base spacing unit
 * @returns spacing value in pixels
 */
export declare const getSpacing: (multiplier: number) => number;
/**
 * Helper to create transition string
 * @param property - CSS property to transition
 * @param duration - Duration key from tokens
 * @param easing - Easing key from tokens
 */
export declare const createTransition: (property: string, duration?: keyof typeof designTokens.transitions.duration, easing?: keyof typeof designTokens.transitions.easing) => string;
