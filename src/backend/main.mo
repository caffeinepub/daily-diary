import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";



actor {
  // Data types
  type JournalEntry = {
    id : Nat;
    title : Text;
    content : Text;
    timestamp : Int;
    tags : [Text];
  };

  type Tag = {
    name : Text;
    created : Int;
  };

  public type LanguagePreference = {
    #english;
    #japanese;
    #spanish;
    #french;
    #chinese;
    #korean;
  };

  type UserSettings = {
    language : LanguagePreference;
    theme : Text;
    notificationsEnabled : Bool;
  };

  public type UserProfile = {
    name : Text;
    language : LanguagePreference;
    theme : Text;
    notificationsEnabled : Bool;
  };

  module JournalEntry {
    public func compare(entry1 : JournalEntry, entry2 : JournalEntry) : Order.Order {
      Nat.compare(entry1.id, entry2.id);
    };
  };

  module Tag {
    public func compare(tag1 : Tag, tag2 : Tag) : Order.Order {
      Text.compare(tag1.name, tag2.name);
    };
  };

  // Shared state
  let entries = Map.empty<Principal, Map.Map<Nat, JournalEntry>>();
  let tags = Map.empty<Principal, Map.Map<Text, Tag>>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextEntryId = 0;

  // Initialize authorization state and mixin
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Profile management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみプロフィールの閲覧が可能です");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("認証エラー: 自分のプロフィールのみ閲覧可能です");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみプロフィールの保存が可能です");
    };
    userProfiles.add(caller, profile);
  };

  // Entry management
  public shared ({ caller }) func createEntry(title : Text, content : Text, tagsList : [Text]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみ日記の作成が可能です");
    };

    let user = caller;

    let entry : JournalEntry = {
      id = nextEntryId;
      title;
      content;
      timestamp = 0;
      tags = tagsList;
    };

    let userEntries = switch (entries.get(user)) {
      case (null) { Map.empty<Nat, JournalEntry>() };
      case (?existing) { existing };
    };

    userEntries.add(nextEntryId, entry);
    entries.add(user, userEntries);
    nextEntryId += 1;
  };

  public query ({ caller }) func getEntry(entryId : Nat) : async JournalEntry {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみ日記の閲覧が可能です");
    };

    let user = caller;

    switch (entries.get(user)) {
      case (null) { Runtime.trap("ユーザーの日記が存在しません") };
      case (?userEntries) {
        switch (userEntries.get(entryId)) {
          case (null) { Runtime.trap("日記が存在しません") };
          case (?entry) { entry };
        };
      };
    };
  };

  public query ({ caller }) func getAllEntries() : async [JournalEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみ日記の閲覧が可能です");
    };

    let user = caller;

    switch (entries.get(user)) {
      case (null) { [] };
      case (?userEntries) {
        userEntries.values().toArray();
      };
    };
  };

  public shared ({ caller }) func updateEntry(entryId : Nat, title : Text, content : Text, tagsList : [Text]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみ日記の更新が可能です");
    };

    let user = caller;

    switch (entries.get(user)) {
      case (null) { Runtime.trap("ユーザーの日記が存在しません") };
      case (?userEntries) {
        switch (userEntries.get(entryId)) {
          case (null) { Runtime.trap("日記が存在しません") };
          case (?existingEntry) {
            let updatedEntry : JournalEntry = {
              id = existingEntry.id;
              title;
              content;
              timestamp = 0;
              tags = tagsList;
            };
            userEntries.add(entryId, updatedEntry);
          };
        };
      };
    };
  };

  public shared ({ caller }) func deleteEntry(entryId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみ日記の削除が可能です");
    };

    let user = caller;

    switch (entries.get(user)) {
      case (null) { Runtime.trap("ユーザーの日記が存在しません") };
      case (?userEntries) {
        switch (userEntries.get(entryId)) {
          case (null) { Runtime.trap("日記が存在しません") };
          case (?_) {
            userEntries.remove(entryId);
          };
        };
      };
    };
  };

  // Tag management
  public shared ({ caller }) func createTag(name : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみタグの作成が可能です");
    };

    let user = caller;

    let tag : Tag = {
      name;
      created = 0;
    };

    let userTags = switch (tags.get(user)) {
      case (null) { Map.empty<Text, Tag>() };
      case (?existing) { existing };
    };

    userTags.add(name, tag);
    tags.add(user, userTags);
  };

  public query ({ caller }) func getTags() : async [Tag] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみタグの閲覧が可能です");
    };

    let user = caller;

    switch (tags.get(user)) {
      case (null) { [] };
      case (?userTags) {
        userTags.values().toArray();
      };
    };
  };

  public shared ({ caller }) func deleteTag(tagName : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみタグの削除が可能です");
    };

    let user = caller;

    switch (tags.get(user)) {
      case (null) { Runtime.trap("ユーザーのタグが存在しません") };
      case (?userTags) {
        switch (userTags.get(tagName)) {
          case (null) { Runtime.trap("タグが存在しません") };
          case (?_) {
            userTags.remove(tagName);
          };
        };
      };
    };
  };

  // Search entries
  public query ({ caller }) func searchEntries(queryText : Text) : async [JournalEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("認証エラー: ユーザーのみ日記の検索が可能です");
    };

    let user = caller;

    switch (entries.get(user)) {
      case (null) { [] };
      case (?userEntries) {
        userEntries.values().toArray().filter(
          func(entry) {
            entry.title.contains(#text queryText) or entry.content.contains(#text queryText)
          }
        );
      };
    };
  };
};
