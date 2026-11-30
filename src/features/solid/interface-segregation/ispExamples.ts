export const ispExamples = {
  badInterface: `interface User {
  viewContent(): void;
  comment(): void;
  deleteComments(): void;
  manageUsers(): void;
  manageSettings(): void;
}

class RegularUser implements User {
  viewContent() {}
  comment() {}

  deleteComments() {
    throw new Error("Not allowed");
  }

  manageUsers() {
    throw new Error("Not allowed");
  }

  manageSettings() {
    throw new Error("Not allowed");
  }
}`,

  interfaces: `interface ContentViewer {
  viewContent(): void;
}

interface Commenter {
  comment(): void;
}

interface CommentModerator {
  deleteComments(): void;
}

interface UserManager {
  manageUsers(): void;
}

interface SettingsManager {
  manageSettings(): void;
}`,

  implementations: `class RegularUser implements ContentViewer, Commenter {
  viewContent() {
    console.log("Viewing content");
  }

  comment() {
    console.log("Adding comment");
  }
}

class Moderator implements ContentViewer, Commenter, CommentModerator {
  viewContent() {
    console.log("Viewing content");
  }

  comment() {
    console.log("Adding comment");
  }

  deleteComments() {
    console.log("Deleting comments");
  }
}

class Admin
  implements
    ContentViewer,
    Commenter,
    CommentModerator,
    UserManager,
    SettingsManager
{
  viewContent() {
    console.log("Viewing content");
  }

  comment() {
    console.log("Adding comment");
  }

  deleteComments() {
    console.log("Deleting comments");
  }

  manageUsers() {
    console.log("Managing users");
  }

  manageSettings() {
    console.log("Managing settings");
  }
}`,

  usage: `const regularUser = new RegularUser();
const moderator = new Moderator();
const admin = new Admin();

regularUser.viewContent();
regularUser.comment();

moderator.deleteComments();

admin.manageUsers();
admin.manageSettings();`,
};