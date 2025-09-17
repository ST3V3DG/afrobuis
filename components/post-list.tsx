import { getAnnouncements } from '@/server/announcements';
import { useQuery } from '@tanstack/react-query';
import { Post } from './post';
import { type Post as PostType } from '@/lib/types';
import Loader from './loader';

export default function PostsList() {
  
  const announcementsQuery = useQuery({
    queryKey: ["announcements"],
    queryFn: () => getAnnouncements(),
  });

  if (announcementsQuery.isLoading) {
    return <Loader />;
  }

  if (announcementsQuery.isError) {
    return <div className='text-center'>Error loading posts.</div>;
  }

  if (!announcementsQuery.data || announcementsQuery.data.length === 0) {
    return <div className='text-center'>No posts available.</div>;
  }

  // console.log(announcementsQuery.data);

  return (
    <div className="divide-y divide-border">
      {announcementsQuery.data.data.data.data.map((post: PostType) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}