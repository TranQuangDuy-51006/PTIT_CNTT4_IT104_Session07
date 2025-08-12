console.log("Bài 9: ");

class User {
  public id: number;
  public posts: Post[];
  public followers: User[];

  constructor(id: number) {
    this.id = id;
    this.posts = [];
    this.followers = [];
  }

  createPost(content: string): Post {
    const newPost = new Post(Date.now(), this.id, content);
    this.posts.push(newPost);
    return newPost;
  }

  comment(postId: number, commentContent: string, allPosts: Post[]): void {
    const post = allPosts.find(function (p) {
      return p.id === postId;
    });
    if (post) {
      const newComment = new PostComment(Date.now(), this.id, commentContent);
      post.addComment(newComment);
    }
  }

  follow(user: User): void {
    if (this.followers.indexOf(user) === -1 && user !== this) {
      this.followers.push(user);
    }
  }

  likePost(postId: number, allPosts: Post[]): void {
    const post = allPosts.find(function (p) {
      return p.id === postId;
    });
    if (post) {
      post.addLike(this.id);
    }
  }

  viewFeed(): Post[] {
    let result: Post[] = [];
    for (let i = 0; i < this.followers.length; i++) {
      result = result.concat(this.followers[i].posts);
    }
    return result;
  }
}

class Post {
  public id: number;
  public likes: number[];
  public comments: PostComment[];
  public userId: number;
  public content: string;

  constructor(id: number, userId: number, content: string) {
    this.id = id;
    this.userId = userId;
    this.content = content;
    this.likes = [];
    this.comments = [];
  }

  addLike(userId: number): void {
    if (this.likes.indexOf(userId) === -1) {
      this.likes.push(userId);
    }
  }

  addComment(comment: PostComment): void {
    this.comments.push(comment);
  }
}

class PostComment {
  public id: number;
  public userId: number;
  public content: string;
  public replies: PostComment[];

  constructor(id: number, userId: number, content: string) {
    this.id = id;
    this.userId = userId;
    this.content = content;
    this.replies = [];
  }

  addReply(reply: PostComment): void {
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
