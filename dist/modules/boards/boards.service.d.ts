import { type AssignableRole, type Role } from '@mirro/shared';
export declare const boardService: {
    listBoardsForUser(userId: string): Promise<Array<Record<string, unknown>>>;
    createBoard(workspaceId: string, userId: string, title: string): Promise<import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    getBoardById(boardId: string): Promise<Record<string, unknown> | null>;
    renameBoard(boardId: string, title: string): Promise<Record<string, unknown> | null>;
    deleteBoard(boardId: string): Promise<boolean>;
    updateShareRole(boardId: string, shareRole: Role): Promise<{
        shareToken?: string;
        shareRole?: Role;
    } | null>;
    listMembers(boardId: string): Promise<({
        userId: string;
        name: string;
        email: string;
        avatarColor: string;
        role: "owner" | "editor" | "commenter" | "viewer";
    } | null)[] | null>;
    inviteMember(boardId: string, inviterName: string, email: string, role: AssignableRole): Promise<{
        status: 404;
        error: string;
        member?: undefined;
    } | {
        status: 400;
        error: string;
        member?: undefined;
    } | {
        status: 201;
        member: {
            userId: string;
            name: string;
            email: string;
            avatarColor: string;
            role: "editor" | "commenter" | "viewer";
        };
        error?: undefined;
    }>;
    updateMemberRole(boardId: string, targetUserId: string, role: AssignableRole): Promise<{
        status: 404;
        error: string;
        userId?: undefined;
        role?: undefined;
    } | {
        status: 400;
        error: string;
        userId?: undefined;
        role?: undefined;
    } | {
        status: 200;
        userId: string;
        role: "editor" | "commenter" | "viewer";
        error?: undefined;
    }>;
    removeMember(boardId: string, targetUserId: string): Promise<{
        status: 404;
        error: string;
        userId?: undefined;
    } | {
        status: 400;
        error: string;
        userId?: undefined;
    } | {
        status: 200;
        userId: string;
        error?: undefined;
    }>;
    saveSnapshot(boardId: string): Promise<number>;
    listVersions(boardId: string): Promise<(import("mongoose").FlattenMaps<import("../../models/BoardSnapshot.js").IBoardSnapshot> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    restoreVersion(boardId: string, version: number): Promise<boolean>;
};
