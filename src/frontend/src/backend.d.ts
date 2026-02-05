import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Tag {
    created: bigint;
    name: string;
}
export interface JournalEntry {
    id: bigint;
    title: string;
    content: string;
    tags: Array<string>;
    timestamp: bigint;
}
export interface UserProfile {
    theme: string;
    notificationsEnabled: boolean;
    name: string;
    language: LanguagePreference;
}
export enum LanguagePreference {
    japanese = "japanese",
    chinese = "chinese",
    spanish = "spanish",
    french = "french",
    english = "english",
    korean = "korean"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createEntry(title: string, content: string, tagsList: Array<string>): Promise<void>;
    createTag(name: string): Promise<void>;
    deleteEntry(entryId: bigint): Promise<void>;
    deleteTag(tagName: string): Promise<void>;
    getAllEntries(): Promise<Array<JournalEntry>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getEntry(entryId: bigint): Promise<JournalEntry>;
    getTags(): Promise<Array<Tag>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchEntries(queryText: string): Promise<Array<JournalEntry>>;
    updateEntry(entryId: bigint, title: string, content: string, tagsList: Array<string>): Promise<void>;
}
