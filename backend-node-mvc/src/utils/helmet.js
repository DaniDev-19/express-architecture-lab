export const helmetOptions = {
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'none'"], 
            frameAncestors: ["'none'"], 
        },
    },
    noSniff: true,
    hidePoweredBy: true,
    hsts: {
        maxAge: 31536000, 
        includeSubDomains: true,
        preload: true,
    },
};
