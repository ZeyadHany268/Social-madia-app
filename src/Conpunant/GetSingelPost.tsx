import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ErrorState from "./ErrorState";
import LoadingPosts from "./LoadingPosts";
import PostCard from "./PostCard";
import { getSinglePost } from "../api/posts";
import { getErrorMessage } from "../api/client";
import { objectFrom } from "../api/parse";
import type { PostData } from "../Types/Post.type";

export default function GetSinglePost() {
  const { id } = useParams();

  const { data, isError, isLoading, error, refetch } = useQuery({
    queryKey: ["getSinglePost", id],
    queryFn: () => getSinglePost(id!),
    enabled: !!id,
  });

  // Same tolerant reading as the rest of the app: the API wraps payloads differently per endpoint.
  const post = objectFrom<PostData>(data, ["post"]);

  return (
    <div className="reading space-y-4 py-6">
      {isLoading && <LoadingPosts />}
      {isError && <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />}
      {!isLoading && !isError && !post && (
        <ErrorState title="This post is gone" message="It may have been deleted by its author." onRetry={() => refetch()} />
      )}
      {post && (
        <h1 className="sr-only">
          {post.user?.name ? `Post by ${post.user.name}` : "Post"}
        </h1>
      )}
      {post && <PostCard key={post._id} post={post} isSinglePost />}
    </div>
  );
}
