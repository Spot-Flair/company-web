import { readTime, type Post } from "@/features/blog/data";

/** The text of an article row: category and reading time, title, author and date, excerpt. */
export default function PostSummary({ post, classes }: { post: Post; classes: { meta: string; title: string; text: string } }) {
  return (
    <>
      <div>
        <p className={`mono ${classes.meta}`}>
          <span className="muted">{post.categories.join(", ")}, </span>
          {readTime(post)}
        </p>
        <h3 className={classes.title}>{post.title}</h3>
        <p className={`mono ${classes.meta}`}>
          {post.author}, <span className="muted">{post.date}</span>
        </p>
      </div>
      <p className={`muted ${classes.text}`}>{post.excerpt}</p>
    </>
  );
}
