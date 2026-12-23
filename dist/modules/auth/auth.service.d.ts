export declare const authService: {
    register(input: {
        email: string;
        password: string;
        name: string;
    }): Promise<{
        status: 409;
        error: string;
        token?: undefined;
        user?: undefined;
        defaultBoardId?: undefined;
    } | {
        status: 201;
        token: string;
        user: {
            id: any;
            email: string;
            name: string;
            avatarColor: string;
        };
        defaultBoardId: any;
        error?: undefined;
    }>;
    login(input: {
        email: string;
        password: string;
    }): Promise<{
        status: 401;
        error: string;
        token?: undefined;
        user?: undefined;
    } | {
        status: 200;
        token: string;
        user: {
            id: any;
            email: string;
            name: string;
            avatarColor: string;
        };
        error?: undefined;
    }>;
    getCurrentUser(userId: string): Promise<{
        id: string;
        email: string;
        name: string;
        avatarColor: string;
    } | null>;
};
