import { __ } from '@wordpress/i18n';
import { getActiveLanguageTag } from '../../lib/i18n';
import { Icon, arrowUp } from '@wordpress/icons';
import type { usePlaygroundUpdates } from '../../lib/hooks/use-playground-updates';
import { PaneLoading } from '../pane-loading';
import css from './playground-updates.module.css';

/** Shows Make announcements without navigating or modifying the running site. */
export function PlaygroundUpdates({
	posts,
	status,
}: Pick<ReturnType<typeof usePlaygroundUpdates>, 'posts' | 'status'>) {
	return (
		<div className={css.updates}>
			{status === 'loading' && !posts.length ? (
				<PaneLoading
					message={__(
						'Loading Playground updates…',
						'playground-website'
					)}
				/>
			) : (
				<>
					{status === 'error' && (
						<p className={css.notice} role="status">
							{posts.length
								? __(
										'Showing saved updates. The latest posts could not be checked.',
										'playground-website'
									)
								: __(
										'Updates could not be loaded. You can read them on the Playground blog.',
										'playground-website'
									)}
						</p>
					)}
					{status === 'ready' && !posts.length && (
						<p className={css.notice}>
							{__(
								'No updates have been published yet.',
								'playground-website'
							)}
						</p>
					)}
					<ul className={css.posts}>
						{posts.map((post) => (
							<li key={post.id}>
								<a
									href={post.url}
									target="_blank"
									rel="noopener noreferrer"
								>
									<time
										dateTime={new Date(
											post.date
										).toISOString()}
									>
										{new Date(post.date).toLocaleDateString(
											getActiveLanguageTag(),
											{
												year: 'numeric',
												month: 'long',
												day: 'numeric',
											}
										)}
									</time>
									<h3>
										<span>{post.title}</span>
										<Icon
											className={css.linkArrow}
											icon={arrowUp}
											size={14}
										/>
									</h3>
								</a>
							</li>
						))}
					</ul>
				</>
			)}
			<a
				className={css.blogLink}
				href="https://make.wordpress.org/playground/category/updates/"
				target="_blank"
				rel="noopener noreferrer"
			>
				{__('All Playground updates', 'playground-website')}
				<Icon className={css.linkArrow} icon={arrowUp} size={14} />
			</a>
		</div>
	);
}
