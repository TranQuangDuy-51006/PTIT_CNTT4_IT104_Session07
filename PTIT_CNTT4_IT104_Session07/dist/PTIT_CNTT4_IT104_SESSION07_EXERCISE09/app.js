"use strict";
console.log("Bài 9: ");
class User {
    constructor(id) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }
    createPost(content) {
        const newPost = new Post(Date.now(), this.id, content);
        this.posts.push(newPost);
        return newPost;
    }
    comment(postId, commentContent, allPosts) {
        const post = allPosts.find(function (p) {
            return p.id === postId;
        });
        if (post) {
            const newComment = new PostComment(Date.now(), this.id, commentContent);
            post.addComment(newComment);
        }
    }
    follow(user) {
        if (this.followers.indexOf(user) === -1 && user !== this) {
            this.followers.push(user);
        }
    }
    likePost(postId, allPosts) {
        const post = allPosts.find(function (p) {
            return p.id === postId;
        });
        if (post) {
            post.addLike(this.id);
        }
    }
    viewFeed() {
        let result = [];
        for (let i = 0; i < this.followers.length; i++) {
            result = result.concat(this.followers[i].posts);
        }
        return result;
    }
}
class Post {
    constructor(id, userId, content) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }
    addLike(userId) {
        if (this.likes.indexOf(userId) === -1) {
            this.likes.push(userId);
        }
    }
    addComment(comment) {
        this.comments.push(comment);
    }
}
class PostComment {
    constructor(id, userId, content) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }
    addReply(reply) {
        this.replies.push(reply);
    }
}
const user1 = new User(1);
const user2 = new User(2);
user1.follow(user2);
const post2 = user2.createPost("thiếu 1 slot");
user1.likePost(post2.id, [post2]);
user1.comment(post2.id, "đợi", [post2]);
console.log("user1:", user1.viewFeed());
console.log("user2:", post2);
