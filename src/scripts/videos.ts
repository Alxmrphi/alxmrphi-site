// A video starts as its cover picture. Nothing loads from YouTube until it is clicked.
for (const link of document.querySelectorAll<HTMLAnchorElement>('main .lines a[href*="youtube.com/watch"]:has(img)')) {
  link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; // opens YouTube in a new tab or window
    e.preventDefault();
    const { searchParams } = new URL(link.href);
    const title = link.textContent!.trim();
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${searchParams.get('v')}?autoplay=1&start=${parseInt(searchParams.get('t') ?? '0')}`;
    player.title = title;
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.referrerPolicy = 'strict-origin-when-cross-origin'; // YouTube refuses to play without it
    const caption = document.createElement('a');
    caption.href = link.href;
    caption.textContent = title;
    const box = document.createElement('span');
    box.className = 'video';
    box.append(player, caption);
    link.replaceWith(box);
    player.focus();
  });
}

export {};
