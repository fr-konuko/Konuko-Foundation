import { SiteIcon } from '@/components/SiteIcon'
import Link from 'next/link'

export type StoryCardData = {
  _id: string
  title: string
  slug?: string
  personName?: string
  age?: number
  location?: string
  summary?: string
  imageUrl?: string
}

export function StoryCard({ story }: { story: StoryCardData }) {
  const storyPath = story.slug || story._id

  return (
    <article className="card story-card">
      <div className="story-card-image">
        {story.imageUrl && <img src={story.imageUrl} alt={story.personName || story.title} />}
        <span className="story-person">
          {story.personName || story.title}{typeof story.age === 'number' ? `, ${story.age}` : ''}
        </span>
      </div>
      <div className="story-card-body">
        <h3><Link href={`/stories/${encodeURIComponent(storyPath)}`}>{story.title}</Link></h3>
        {story.location && <span className="story-place"><SiteIcon name="pin" size={16} /> {story.location}</span>}
        {story.summary && <p>{story.summary}</p>}
        <Link className="story-learn-more" href={`/stories/${encodeURIComponent(storyPath)}`}>
          Read more
        </Link>
      </div>
    </article>
  )
}
