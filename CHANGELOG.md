# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added

- Added "Invite codes" page.

### Changed

- Show "Hide image" button even if post is not marked as sensitive.
- Don't automatically focus on post editor when on mobile.

### Fixed

- Removed `withDefaults` import warning.

## [6.1.0] - 2026-11-28

### Added

- Added option for creating a private group to group form.
- Added page for managing group membership requests.
- Allowed admins to remove members from private groups.
- Added "edit group" and "delete group" buttons to the top panel in group timeline.

### Changed

- Improved vertical alignment of icons in profile blocks.
- Navigate to group timeline after creating group.
- Changed icon for "Edit group" action.
- Navigate to created thread instead of home timeline when reposting with comment.
- Updated translations ([#183](https://codeberg.org/silverpill/mitra-web/pulls/183)).

### Fixed

- Hide group form while group data is loading.

## [6.0.1] - 2026-11-20

### Changed

- Ask for `read` and `write` scopes when requesting an access token.
- Updated translations ([#182](https://codeberg.org/silverpill/mitra-web/pulls/182)).

### Fixed

- Don't focus on post editor when loading home timeline from cache.

## [6.0.0] - 2026-11-14

### Changed

- Use `Account.group_type` field instead of `is_group`.

### Removed

- Removed "Save to IPFS" feature.

## [5.13.0] - 2026-11-11

### Added

- Added "Followers" tab to group members list.

### Changed

- Updated translations ([#181](https://codeberg.org/silverpill/mitra-web/pulls/181)).

## [5.12.0] - 2026-10-31

### Added

- Display a warning when non-member views private group timeline.
- Remember home timeline state when navigating to conversation.

### Changed

- Don't allow replies with "Conversation" visibility in public conversations.
- Allow subscribers-only replies under user's own public posts.
- Send access token when loading aliases for a profile.
- Harden custom emoji renderer against XSS.

### Fixed

- Removed extra space near "Show more" button at search results page.
- Fixed "user must be authenticated" error in browser console when viewing profile as guest.

## [5.11.0] - 2026-10-07

### Changed

- Updated translations ([#178](https://codeberg.org/silverpill/mitra-web/pulls/178)).

### Removed

- Removed "View custom feeds" item from current user's profile menu.

## [5.10.0] - 2026-08-24

### Added

- Added "Custom feeds" and "Groups" to "Explore" page.
- Included profile menu action for finding custom feeds to which the user has been added.
- Added "Mute conversation" option to post menu.
- Added support for posting to a private group.
- Added "Explore" link to sidebar.
- Moved "Local", "Federated" and "Profile directory" links from sidebar to "Explore" page.

### Changed

- Use `Status.conversation.tracking` property instead of `Status.conversation_tracking`.
- Add alt text to "More" icons on post blocks and profile page.
- Force visibility to "Public" when posting to a public group.
- Hide federated timeline from "Explore" page if access to timeline is restricted.
- Updated translations ([#177](https://codeberg.org/silverpill/mitra-web/pulls/177)).

### Fixed

- Fixed indentation of nested lists in post content.

## [5.9.0] - 2026-08-11

### Added

- Added user management page.
- Added support for `moderation_warning` notifications.
- Allow group admins to delete posts in their groups.

### Changed

- Send authentication token when retrieving group members.
- Improved session table appearance.
- Updated translations ([#176](https://codeberg.org/silverpill/mitra-web/pulls/176)).

### Removed

- Removed "View group profile" item from post menu.
- Removed "Likes" page.

### Fixed

- Fixed missing whitespace at the bottom of some pages.

## [5.8.0] - 2026-07-31

### Added

- Added "Reactions" tab to user's own profile page.
- Display "in group {group}" subheader if post is addressed to a group.
- Added "Group members" page.

### Changed

- Updated translations ([#174](https://codeberg.org/silverpill/mitra-web/pulls/174)).

## [5.7.1] - 2026-07-12

### Changed

- Updated translations ([#173](https://codeberg.org/silverpill/mitra-web/pulls/173)).

### Fixed

- Fixed alignment of filter button checkboxes in WebKit browsers.
- Don't show "Follow" button on user's own profile.

## [5.7.0] - 2026-07-09

### Added

- Added optional `max_id` query parameter to profile page URL ([#171](https://codeberg.org/silverpill/mitra-web/pulls/171)).
- Added "Description" field to group creation form.
- Added interface for deleting moderated groups.
- Added interface for editing group profiles.
- Converted "Group" badge into a link to group timeline.
- Added "View group profile" item to post menu (admin only).
- Show total number of voters in a poll.
- Added pagination to subscriber list on profile page.
- Replaced "Posts with replies" tab on profile page with a filter.
- Added reposts filter to "Posts" tab on profile page.

### Changed

- Made `Account.is_group` field required.
- Assign unique paths to tabs in group list.
- Redirect to "Moderating" tab once a group has been created.
- Assign unique paths to tabs in follow request list.
- Speed up loading of posts on profile page.
- Updated translations ([#170](https://codeberg.org/silverpill/mitra-web/pulls/170)).

### Fixed

- Don't hide follow request list when loading next page.

## [5.6.0] - 2026-06-26

### Added

- Show "Group" badge when viewing group profile.
- Added "Create group" page.
- Display groups the user is moderating on "Groups" page.

### Changed

- Updated translations ([#169](https://codeberg.org/silverpill/mitra-web/pulls/169)).

### Fixed

- Fixed home timeline marker appearing after publishing a post.

## [5.5.0] - 2026-06-10

### Added

- Added "Groups" page and group timelines.
- Added ability to create posts in groups.
- Added "Load conversation" item to post menu (admin only).

### Changed

- Display plaintext unicode emoji symbols in reactions as explicit emojis.
- Updated translations ([#168](https://codeberg.org/silverpill/mitra-web/pulls/168)).

### Fixed

- Don't show page reload alert if attempt to load conversation fails.
- Fixed custom emoji size in emoji reaction notification.
- Fixed timeline marker appearing during loading.

## [5.4.0] - 2026-05-27

### Added

- Added button to show all profile fields.

### Changed

- Don't update home timeline marker after publishing a new post.
- Changed home timeline read marker style.
- Increased lightness of block background in dark mode.
- Allow non-admins to load latest and featured posts.
- Load `viem` module lazily.
- Updated translations ([#167](https://codeberg.org/silverpill/mitra-web/pulls/167)).

### Fixed

- Don't show page reload alert if attempt to load latest/featured posts fails.

### Removed

- Drop support for servers not providing `favorite_emojis` in configuration.

## [5.3.0] - 2026-05-13

### Added

- Resolve mentions pasted into post editor.
- Use "like" icon defined in the server configuration.
- Read default emojis for emoji picker from the server configuration.
- Mark position of the last read post in the home timeline.

### Changed

- Updated translations ([#164](https://codeberg.org/silverpill/mitra-web/pulls/164), [#165](https://codeberg.org/silverpill/mitra-web/pulls/165)).
- Use post height instead of text length to determine when to collapse.

## [5.2.0] - 2026-04-24

### Added

- Display `<redtext` in posts.
- Added CSS variables for greentext and redtext colors.
- Added pagination to gallery.
- Display all attached images in gallery.

### Changed

- Allow up to 2 whitespace characters in greentext.
- Use short timestamps in posts by default.
- Prevent clipping of timestamp in quoted post.
- Updated translations ([#159](https://codeberg.org/silverpill/mitra-web/pulls/159)).
- Replaced `{0}` in translation strings with named parameters.

### Removed

- Removed unused strings from translation files.

### Fixed

- Fixed #️⃣ emoji reaction.
- Use short timestamp in quoted posts when short timestamps are enabled.

## [5.1.0] - 2026-04-08

### Added

- Added likes (favourites) page ([#157](https://codeberg.org/silverpill/mitra-web/pulls/157)).

### Changed

- Focus on username input when clicking on hostname addon in login form.
- Use `max_profile_fields` value provided by the server.
- Updated translations ([#156](https://codeberg.org/silverpill/mitra-web/pulls/156), [#158](https://codeberg.org/silverpill/mitra-web/pulls/158)).

### Fixed

- Fixed rendering of `<p>` blocks inside list items.
- Stop using deprecated identity proof endpoint.

## [5.0.0] - 2026-03-23

## [4.20.0] - 2026-03-19

### Changed

- Improved rendering of list items without `ul` / `ol` parent.
- Updated translations ([#155](https://codeberg.org/silverpill/mitra-web/pulls/155)).
- Switched to new notification text translations.

## [4.19.0] - 2026-02-27

### Added

- Show outgoing follow requests on "Follow requests" page.

### Changed

- Prepared notification texts with placeholders for translation.
- Switched to new repost action translations.
- Updated translations ([#154](https://codeberg.org/silverpill/mitra-web/pulls/154)).

### Fixed

- Don't show "Repost" in repost counter tooltip while author list is loading.

## [4.18.0] - 2026-02-12

### Added

- Added setting for changing default post language.
- Display payment amount in payment notifications.
- List users who reacted to a post in reaction counter tooltip ([#149](https://codeberg.org/silverpill/mitra-web/pulls/149)).
- List users who reposted a post in repost counter tooltip ([#149](https://codeberg.org/silverpill/mitra-web/pulls/149)).

### Changed

- Changed default request timeout to 120 seconds.
- Read `configuration.timelines_access.live_feeds.remote` to determine visibility of federated timeline.
- Use `Account.source.privacy` to store default post visibility.
- Don't show repost counter if the number is 0.
- Updated translations ([#152](https://codeberg.org/silverpill/mitra-web/pulls/152)).

### Fixed

- Fixed wrapping of `payment_anonymous` action on small screens.

## [4.17.0] - 2026-02-05

### Added

- Added `--avatar-border-radius` CSS variable for customization.
- Display message when notification list is empty.
- Display unread notification count in page title.
- Added option to refresh notification count every 30 seconds.
- Support `payment_anonymous` notification type.

### Changed

- Added "configure" button to custom feed header.
- Remove OAuth client credentials from local storage if they are not valid.
- Increased line height in session table.
- Replaced application version with hostname in OAuth client name.
- Set timeout to 60 seconds on all API requests.
- Updated translations ([#148](https://codeberg.org/silverpill/mitra-web/pulls/148), [151](https://codeberg.org/silverpill/mitra-web/pulls/151)).

### Fixed

- Limit number of relationship query arguments to prevent `NetworkError` in Firefox.
- Always generate error on unexpected response status.

## [4.16.0] - 2026-01-02

### Added

- Added support for conversation following.
- Don't show full post in timeline if its content is too long.

### Changed

- Use Instance API v2.
- Change "Publish" to "Send" if post visibility is "Direct".
- Updated translations ([#147](https://codeberg.org/silverpill/mitra-web/pulls/147)).

## [4.15.0] - 2025-12-22

### Added

- Remove identity proof when clicking on checkmark while pressing Ctrl.
- Added support for direct Monero payments.

### Changed

- Made follower removal confirmation translatable.
- Display custom emojis in greentext.
- Updated translations ([#146](https://codeberg.org/silverpill/mitra-web/pulls/146)).

### Removed

- Removed support for token gate.

### Fixed

- Don't change toggled content warning button on hover.

## [4.14.0] - 2025-11-28

### Added

- Suggest replying from the home server when guest clicks on a reply button.
- Added icon to "Subscribe" button on profile page.
- Added setting for shortening time unit in post timestamp.
- Added session manager.
- Allow to add subscribers when paid subscriptions are not enabled.

### Changed

- Made remote follow alert translatable.
- Reduced space between words in post timestamp.
- Updated translations ([#142](https://codeberg.org/silverpill/mitra-web/pulls/142), [#143](https://codeberg.org/silverpill/mitra-web/pulls/143)).
- Change color of "replying to" element on hover.
- Increased line height in poll footer.
- Register client before logging in.

### Fixed

- Prevent display name in notification header from shrinking too much on small screens.
- Prevent overflow in poll options.
- Prevent overflow in tables within a post.
- Don't show number of minutes in payment status when it is negative.

## [4.13.0] - 2025-11-13

### Added

- Add alt text tooltips to attached audio and video.
- Display custom emojis in profile fields.

### Changed

- Do not allow replying with "Subscribers only" visibility to public posts.
- Updated translations ([#139](https://codeberg.org/silverpill/mitra-web/pulls/139)).

### Fixed

- Fixed incorrect display of pre-release version on About page.
- Fixed custom emojis not being displayed in blockquotes.

## [4.12.0] - 2025-10-26

### Changed

- Display loader on identity proof page.
- Take minimum payment amount from a payment option attached to profile.
- Support displaying polls without end date.

### Fixed

- Fixed incorrect minisign command on identity proof page.
- Fixed invalid tooltip for searched unicode emoji.

## [4.11.0] - 2025-10-09

## Changed

- Updated translations ([#137](https://codeberg.org/silverpill/mitra-web/pulls/137)).

### Fixed

- Fixed "Pay" button not working when subscription is remote and Monero integration is not enabled.

## [4.10.1] - 2025-09-21

### Changed

- Updated translations ([#135](https://codeberg.org/silverpill/mitra-web/pulls/135)).

## [4.10.0] - 2025-09-16

### Added

- Added tooltip to webfinger address on profile page.
- Use browser's default language for translation if the user is not authenticated.
- Added "Explore" page (hidden).

### Changed

- Disable "Save" button in custom feed update form if feed name is empty.
- Add whitespace at the beginning of `<dd>` elements.
- Prepared landing page for translation.
- Moved visibility selector to the right side of post editor.
- Updated translations ([#133](https://codeberg.org/silverpill/mitra-web/pulls/133)).

### Fixed

- Don't display second "Delete post" item in post menu if the post is authored by admin.
- Changed position of dropdown menus on small screens to prevent overflowing.

## [4.9.0] - 2025-08-31

### Added

- Show "Delete post" button in post menu if current user is admin.
- Show "Delete user" button in profile menu if current user is admin.

### Changed

- Ask server for a single result when searching for an account at subscription page.
- Updated translations ([#132](https://codeberg.org/silverpill/mitra-web/pulls/132)).

### Fixed

- Removed extra space between post preview and attachments.
- Fixed image overflow in lightbox.

## [4.8.0] - 2025-08-18

### Added

- Allow local usernames containing uppercase letters and hyphens ([#129](https://codeberg.org/silverpill/mitra-web/pulls/129)).
- Display error message at subscription page if recipient doesn't exist.
- Display error message at gallery page if profile doesn't exist.

### Changed

- Replaced "Copy object ID" `<button>` with link.
- Added robots=noindex meta tag to `index.html`.
- Improved table styles.
- Do not enlarge small attached images.
- Replaced "Subscription expired {date}" with "Subscription expired on {date}".
- Don't display prompt in post editor when editing existing post.
- Show empty post editor if markdown source is not available.
- Require guest subscriber to enter full Fediverse address at subscription page.
- Removed link from sender block on subscription page.
- Don't open external links in new tabs in guest mode.
- Scroll to post when clicking on post timestamp in guest mode.
- Don't display remote profile pages to unauthenticated users.
- Open remote site when clicking on "View conversation" button in guest mode.
- Show loader at subscription page while profile is being retrieved.
- Don't display remote gallery pages to unauthenticated users.
- Do not enlarge small images in gallery.
- Updated translations ([#131](https://codeberg.org/silverpill/mitra-web/pulls/131)).

### Fixed

- Add space between post header and quote when content is empty.
- Fixed broken link to remote subscription page in guest mode.
- Fixed broken first link in "replying to" block in guest mode.

## [4.7.0] - 2025-08-01

### Changed

- Require `Status` entities to have `hidden` attribute.
- Set `order` parameter to `active` when accessing `/api/v1/directory`.
- Updated translations ([#130](https://codeberg.org/silverpill/mitra-web/pulls/130)).

## [4.6.0] - 2025-07-16

### Added

- Added Persian translation ([#127](https://codeberg.org/silverpill/mitra-web/pulls/127)).
- Support uploading from URL.

### Changed

- Updated translations ([#127](https://codeberg.org/silverpill/mitra-web/pulls/127), [#128](https://codeberg.org/silverpill/mitra-web/pulls/128)).
- Require NodeJS 20.
- Disable "Vote" button while vote is being processed.
- Read minimum payment amount from `/api/v1/instance` data.
- Don't display quoted post if author is muted.
- Don't convert instance title to uppercase on landing page.
- Changed icon for Local timeline.

## [4.5.1] - 2025-06-23

### Changed

- Disable subscription pay/extend button while request is processed.

### Fixed

- Fixed incorrect subscriber count on "Manage subscriptions" page after receiving a payment.

## [4.5.0] - 2025-06-18

### Added

- Added Vietnamese translation ([#124](https://codeberg.org/silverpill/mitra-web/pulls/124)).

### Changed

- Replace link target in mentions, hashtags and quote links.
- Updated translations ([#126](https://codeberg.org/silverpill/mitra-web/pulls/126)).

### Fixed

- Fixed broken custom emojis in bio when it is wrapped in `<div>` tag.
- Create greentext if there is a space after ">" sign.

## [4.4.0] - 2025-06-05

### Added

- Close lightbox when "Esc" is pressed.
- Set repost visibility to "Followers" if that is default post visibility.

### Changed

- Use parameter names without square brackets when creating and updating posts.
- Open lightbox when clicking on image in quote.
- Expand post menu upwards when dropdown doesn't fit into viewport.

### Fixed

- Make image in lightbox full-width in WebKit-based browsers.
- Don't navigate to post when clicking on quoted video in WebKit-based browsers.
- Fixed a "shifting textarea" bug in FireFox.
- Don't render ">" sign as greentext if not followed by text.

## [4.3.0] - 2025-05-18

### Changed

- Put "Load featured posts" menu item before "Load latest posts".
- Allow custom emojis inside `<i>` tags.
- Use datetime format associated with the preferred language.
- Render `<blockquote>` elements with as quotes instead of greentext.
- Updated translations ([#110](https://codeberg.org/silverpill/mitra-web/pulls/110)).

## [4.2.1] - 2025-05-08

### Changed

- Improved display of non-square custom emojis in post content.
- Updated translations ([#109](https://codeberg.org/silverpill/mitra-web/pulls/109)).

### Fixed

- Fixed undoing reactions with custom emojis.
- Fixed non-square custom emojis covering surrounding text.

## [4.2.0] - 2025-05-06

### Added

- Added "Load featured posts" button to profile menu.

### Changed

- Allowed custom emojis in headers.
- Updated translations ([#105](https://codeberg.org/silverpill/mitra-web/pulls/105)).

### Fixed

- Use correct day/month/year format in post timestamps.

## [4.1.1] - 2025-04-27

### Changed

- Updated translations ([#100](https://codeberg.org/silverpill/mitra-web/pulls/100)).

## [4.1.0] - 2025-04-26

### Changed

- Updated translations ([#81](https://codeberg.org/silverpill/mitra-web/pulls/81)).

## [4.0.0] - 2025-04-17

## [3.23.0] - 2025-04-15

### Added

- Added setting that makes conversations open in new tab.

### Changed

- Don't limit unicode emoji search results to gemoji set.
- Hide repost button if post is not public.
- Move default post visibility select to "Posts" section in "Settings".
- Updated translations ([#77](https://codeberg.org/silverpill/mitra-web/pulls/77), [#80](https://codeberg.org/silverpill/mitra-web/pulls/80)).

### Fixed

- Display custom emojis and greentext when posts are viewed by a guest.
- Don't open new tab if viewing local profile/post as guest.

## [3.22.0] - 2025-04-02

### Added

- Return unicode emoji when it is entered into emoji search input.
- Added "This is an automated account" checkbox to profile form.

### Changed

- Use `Role.permissions_names` instead of `Role.permissions`.
- Improved post header layout.
- Updated translations ([#75](https://codeberg.org/silverpill/mitra-web/pulls/75)).

## [3.21.0] - 2025-03-24

### Changed

- Make gaps between post editor blocks equal to gaps between post blocks.
- Add gaps between attached images.
- Reduce width of post timestamp block on small screens.
- Updated translations ([#72](https://codeberg.org/silverpill/mitra-web/pulls/72)).

## [3.20.1] - 2025-03-17

### Changed

- Detect greentext when it is not at the beginning of a line.
- Updated translations ([#71](https://codeberg.org/silverpill/mitra-web/pulls/71)).

### Fixed

- Don't replace custom emojis in links.
- Always add margins around code blocks.

### Security

- Don't create greentext elements in non-text nodes.
- Don't replace custom emoji shortcodes in non-text nodes.

## [3.20.0] - 2025-03-15

### Added

- Support generating identity proofs with `signify` tool.
- Include all unicode emojis in results when searching for a shortcode in emoji picker.
- Focus on search input when emoji picker is opened.
- Added background to code blocks in posts.
- Added default post visibility setting to "Settings" page.

### Changed

- Allow replying with "conversation" visibility to author's own followers-only post.
- Updated translations ([#69](https://codeberg.org/silverpill/mitra-web/pulls/69)).

### Fixed

- Don't change color of disabled "Publish" button on hover.

## [3.19.0] - 2025-03-09

### Changed

- Added underline to instance name on welcome screen.
- Reduced transparency of image description input.
- Changed "Remove attachment" button style.
- Replaced "Click here to edit description" button with an icon.
- Remove meta tags inserted by server.
- Inject custom CSS link tag at build time.
- Updated translations ([#68](https://codeberg.org/silverpill/mitra-web/pulls/68)).

### Fixed

- Add empty `assets/custom.css` to prevent error 404.

## [3.18.0] - 2025-02-26

### Added

- Added "Copy object ID" item to post menu (admin only).
- Display search operator list when focusing on search field.

### Changed

- Display separator between regular and admin-only menu options.
- Replaced `console.log` with `console.error`.
- Updated translations ([#67](https://codeberg.org/silverpill/mitra-web/pulls/67)).

## [3.17.0] - 2025-02-13

### Added

- Render custom emojis in poll options.
- Navigate to parent post when clicking on "replying to".

### Changed

- Display only one donation button per currency code.
- Put mention of a parent post author at the beginning of "replying to" row.
- Added tooltips to display name and timestamp in quote.
- Improved post header layout on small screens.

### Fixed

- Don't save empty poll options.
- Prevent display name overflow on subscriptions page.
- Fixed incorrect scroll position after thread navigation on small screens.

## [3.16.0] - 2025-02-03

### Changed

- Allow emoji reactions with non-square images.
- Updated translations ([#65](https://codeberg.org/silverpill/mitra-web/pulls/65)).

### Fixed

- Always display "Cancel" and "Publish" reply form buttons in one row.
- Prevent overflow error when entering large number in subscription duration field.

## [3.15.0] - 2025-01-24

### Added

- Implemented poll publishing.
- Switch to editing mode when clicking on preview.
- Expand ellipsized profile fields on click.

### Changed

- Apply light/dark theme to inputs.
- Display polls in quoted posts.
- Use default browser styles for `<select>` element on "Subscriber details" page.
- Adjust `--separator-color` value.
- Search for all occurrences of shortcode fragment when doing emoji autocomplete.
- Always show the author of a parent post in "replying to" block.
- Updated translations ([#64](https://codeberg.org/silverpill/mitra-web/pulls/64)).

### Fixed

- Removed Rollup warning about annotation during build.

## [3.14.0] - 2025-01-14

### Added

- Enable multiple selection in file upload dialog.
- Auto-complete emoji shortcodes.

### Changed

- Display timestamps in quoted posts.
- Add whitespace when auto-completing mentions.
- Handle rejections when generating Ethereum signatures.
- Migrate from ethers v5 to viem.
- Updated translations ([#62](https://codeberg.org/silverpill/mitra-web/pulls/62)).

### Fixed

- Don't overwrite new post draft when reposting with comment.
- Preserve scroll position after submission of post form.
- Prevent avatar from shrinking in quoted posts.
- Fix sensitive media toggle not working in quoted posts.
- Fix removal of custom emoji reaction via emoji picker.

## [3.13.1] - 2025-01-03

### Changed

- Updated translations ([#61](https://codeberg.org/silverpill/mitra-web/pulls/61)).

## [3.13.0] - 2024-12-28

### Added

- Display poll info and enable voting.
- Auto-focus on textarea in post editor.

### Changed

- Use "Conversation" visibility by default when replying in subscribers-only conversation.
- Display error message on "Manage subscriptions" page when Monero address is not valid.

### Fixed

- Restore scroll position after autoresizing textarea.
- Don't show "Post not found" message in conversation view on network errors.

## [3.12.0] - 2024-12-19

### Changed

- Don't display alt text if custom emoji doesn't load.
- Use "Conversation" visibility by default when replying in followers-only conversation.
- Updated translations ([#55](https://codeberg.org/silverpill/mitra-web/pulls/55)).

## [3.11.0] - 2024-12-05

### Changed

- Move "Import follows" and "Move followers" buttons out of "Experiments" section.
- Prepare import and migration pages for translation.
- Try to fetch profile before moving followers.
- Updated translations ([#54](https://codeberg.org/silverpill/mitra-web/pulls/54)).

## [3.10.0] - 2024-11-20

### Added

- Added French translation.
- Support attachment uploading via drag-and-drop.

### Changed

- Updated translations ([#51](https://codeberg.org/silverpill/mitra-web/pulls/51), [#52](https://codeberg.org/silverpill/mitra-web/pulls/52)).
- Add tooltip to disabled visibility selector.
- Set visibility to "Followers" when self-replying to followers-only post.
- Enable username autocomplete on login form.
- Don't allow to edit posts with text/html content type.
- Expect status code 200 when deleting post.
- Moved subscription settings from sidebar to "Settings" page.
- Improved rendering of lists.

### Fixed

- Disable visibility menu when editing existing post.
- Fixed padding on username input addon.

## [3.9.0] - 2024-11-07

### Added

- Support RTL text in posts and profile descriptions.
- Allow followers-only self-replies to followers-only posts.
- Allow replies with "conversation" visibility to followers-only posts.

### Changed

- Improved descriptions of visibility scopes.
- Changed subscription icon.
- Don't hide post menu after bookmarking.
- Move "Hide image" button to top right corner of image.

### Removed

- Removed FreeBSD patch.

### Fixed

- Fix FreeBSD build.
- Fix broken "View post" button on sensitive images in gallery.

## [3.8.0] - 2024-10-25

### Added

- Add `Idempotency-Key` header to request when publishing a new post.

## [3.7.0] - 2024-10-16

### Changed

- Updated translations ([#49](https://codeberg.org/silverpill/mitra-web/pulls/49)).

### Fixed

- Don't change text color on hover when "Publish" button is disabled.

## [3.6.0] - 2024-10-03

### Added

- Added titles to all pages.
- Allow to edit custom feed name.

### Changed

- Convert "Go to previous post" button into link.
- Renamed "Add feed" button to "Create feed".
- Renamed "View replies" link to "View conversation".
- Moved "Delete feed" button to feed configuration page.
- Updated translations ([#47](https://codeberg.org/silverpill/mitra-web/pulls/47)).

### Fixed

- Fixed broken links on "Ethereum" page.
- Removed vue-i18n scope warnings.

## [3.5.0] - 2024-09-17

### Added

- Support custom content warning images.
- Implemented custom feeds.

### Changed

- Updated translations ([#42](https://codeberg.org/silverpill/mitra-web/pulls/42), [#43](https://codeberg.org/silverpill/mitra-web/pulls/43)).
- Add space between paragraphs in bio.
- Changed bookmark pagination mechanism.
- Add empty space under "Show more profiles" button in follower list.
- Changed  "muted accounts" to "muted users".
- Display "No posts found" message if tag timeline is empty.
- Add `target=_blank` to external links in post content.

### Removed

- Drop support for notifications with `reply` type.

## [3.4.0] - 2024-09-04

### Added

- Define CSS variables for landing page customization.
- Attempt to load custom stylesheet when loading app.
- Support notifications with `subscriber_leaving` type.
- Added Russian translation ([#40](https://codeberg.org/silverpill/mitra-web/pulls/40)).

### Changed

- Use `Status.url` when copying link to post.
- Adjusted icon line width.
- Updated translations ([#40](https://codeberg.org/silverpill/mitra-web/pulls/40), [#41](https://codeberg.org/silverpill/mitra-web/pulls/41)).

### Fixed

- Don't delete auth token on connection errors.

## [3.3.0] - 2024-08-28

### Added

- Render custom emojis in profile bio.
- Added unicode emojis to emoji picker.
- Implement bookmarking.

### Changed

- Updated translations ([#38](https://codeberg.org/silverpill/mitra-web/pulls/38)).
- Ignore empty banner image.
- Display `mention` notification with `reply` subtype as reply notification.

### Fixed

- Translate stats in profile card.
- Fix translation error on subscription page.

## [3.2.0] - 2024-08-18

### Added

- Added pagination to search results.
- Display emoji reactions under post.
- Added picker for emoji reactions.
- Added list of muted accounts.
- Display "Post is not available" when post in thread is by muted user.

### Changed

- Updated translations ([#35](https://codeberg.org/silverpill/mitra-web/pulls/35), [#37](https://codeberg.org/silverpill/mitra-web/pulls/37)).
- Changed order of items in profile menu.

### Fixed

- Removed empty Korean translation file.

## [3.1.0] - 2024-08-08

### Changed

- Prepare more strings for translation.
- Updated translations ([#34](https://codeberg.org/silverpill/mitra-web/pulls/34)).

### Fixed

- Adjust height of "bio" field in profile form.

## [3.0.0] - 2024-07-22

### Changed

- Change minimum supported NodeJS version to 18.
- Remove dns.setDefaultResultOrder call from Vite config

### Removed

- Removed Ethereum subscriptions.

## [2.26.0] - 2024-07-20

### Added

- Display indicator when post author is muted.

### Changed

- Update post timestamp in real time.
- Use Pleroma Quote API to create reposts with comments.

### Fixed

- Don't remove profile image when pressing Enter in profile form.

## [2.25.0] - 2024-07-10

### Added

- Added new translations ([#24](https://codeberg.org/silverpill/mitra-web/pulls/24), [#25](https://codeberg.org/silverpill/mitra-web/pulls/25), [#27](https://codeberg.org/silverpill/mitra-web/pulls/27), [#28](https://codeberg.org/silverpill/mitra-web/pulls/28), [#29](https://codeberg.org/silverpill/mitra-web/pulls/29)).
- Added "Load replies" action to post menu.

### Changed

- Insert mention at the beginning of quote post.
- Don't insert mention when quoting one's own post.
- Insert whitespace after inserting mentions in reply or quote post.
- Use actor ID to generate blockicon.
- Move language selector to "Appearance" section of Settings page.
- Enable pluralization of post timestamps.

### Fixed

- Fixed background color of search input in webkit browsers.
- Prevent redirect to landing when loading local timeline as guest.

## [2.24.0] - 2024-06-30

### Added

- Added Dutch translation ([#22](https://codeberg.org/silverpill/mitra-web/pulls/22)).

### Changed

- Hide reposts from "Posts and Replies" tab.

### Fixed

- Use ellipsis character in search box.

## [2.23.0] - 2024-06-23

### Added

- Begin internationalization.

### Changed

- Prefer system UI fonts.

### Fixed

- Hide "Repost with comment" menu item if post is not public.

## [2.22.0] - 2024-06-15

### Added

- Added zoom-in effect to images in custom emoji notifications.

### Changed

- Display error message if attachment upload fails with code `413 Request Entity Too Large`.

### Removed

- Removed EIP-191 activity signing.

### Fixed

- Don't save drafts when editing post.

## [2.21.0] - 2024-06-01

### Changed

- Hide signature field in Monero login form if address field is empty.

### Fixed

- Fixed missing description in emoji reaction notification.

## [2.20.0] - 2024-05-28

### Added

- Added "Move followers" page.

### Changed

- Support `pleroma:emoji_reaction` notification type.
- Added explanatory text to "Identities" page.

### Fixed

- Prevent sidebar from overlapping with header.

## [2.19.0] - 2024-05-22

### Changed

- Rename "Move followers" to "Import followers".
- Add padding to nested lists.

### Fixed

- Fix alignment of unicode emojis in emoji reaction notifications.
- Fix hiding of mention suggestions in preview mode.

## [2.18.0] - 2024-05-07

### Added

- Implement notification grouping.

### Changed

- Disable next page button in notification list during loading.

### Fixed

- Don't build cryptocurrency icons as separate modules.

## [2.17.1] - 2024-04-29

### Changed

- Hide mention suggestions in preview mode.

### Fixed

- Fix bio field update bug in profile form.

## [2.17.0] - 2024-04-27

### Added

- Added "Remove from followers" item to profile menu.
- Added loading indicator to notification list.

### Changed

- Add tooltip to display name in post block.
- Use internal links in post block when user is logged in.
- Add whitespace when inserting custom emoji.
- Change quote background color on hover.

### Fixed

- Don't hide extra field removal button if device does not support hover.

## [2.16.0] - 2024-04-16

### Added

- Added "Load latest posts" to proile menu (only for admins).

### Changed

- Display error if username in login form contains invalid characters.
- Scroll to the top of notification list after navigation.

### Removed

- Removed "Manage subscriptions" item from profile menu.

### Fixed

- Added space between posts in search results.
- Update search results when post is deleted.
- Fixed text overflow in follower list.

## [2.15.1] - 2024-04-09

### Fixed

- Don't publish post if Enter is pressed in emoji search box.
- Display lightbox above sidebar.

## [2.15.0] - 2024-04-07

### Added

- Added emoji picker to post editor.
- Added "Subscriber details" page.
- Allow to add subscribers and extend existing subscriptions.

### Changed

- Added tooltips to actor handles.
- Explain "Accept mentions from" setting.

### Fixed

- Make notification counter visible on small screens.
- Fix incorrect position of follower stats.

## [2.14.0] - 2024-03-30

### Added

- Add ID-based route for gallery.
- Added support for actors without webfinger address.
- Added "Delete account" button to settings page.

### Changed

- Display handle with '@' in account link tooltips.
- Change tooltip text on "Like" and "Repost" buttons after completing action.
- Inline all SVG icons.

### Removed

- Removed NFT support.

### Fixed

- Don't allow profile image upload if media type is not supported.
- Fixed position of extra field removal button in profile form.
- Fixed authentication error occurring after logging out.

## [2.13.0] - 2024-03-12

### Added

- Add option to disable sending with Ctrl-Enter.
- Display notifications with `emoji_reaction` type.

### Changed

- Disable sending with Ctrl-Enter by default.
- Add alt text to attached images in post editor.
- Inline cryptocurrency SVG icons.

### Fixed

- Preserve aspect ratio of custom emojis.

## [2.12.0] - 2024-02-26

### Added

- Support "People I follow and my followers" mention policy.
- Add "Mute author" to post dropdown menu at tag timeline, notification list and in thread view.

### Changed

- Make `Account.mention_policy` field non-nullable.
- Inline some SVG icons.
- Rename "Only known users" mention policy to "Everybody except new accounts".
- Display "Unmute author" menu item when post author is muted.

### Fixed

- Fix lock icon color on Follow button.

## [2.11.0] - 2024-02-20

### Added

- Display federated timeline to all users unless `federated_timeline_restricted` is set to `true`.
- Allow to choose from whom to accept mentions.

### Changed

- Detect hashtags marked by rel=tag in post content.
- Use textarea for editing image descriptions.

## [2.10.0] - 2024-02-17

### Added

- Display "Automated" badge if account is a bot.
- Allow editing image descriptions.

### Changed

- Changed arrow shape on landing page.
- Inline SVGs on landing page.
- Stop using `/api/v1/accounts/search_public` API endpoint.

### Fixed

- Restore attachments after cancelling post update.

## [2.9.0] - 2024-02-07

### Added

- Add loader to profile directory page.
- Suggest re-verification if identity proof is outdated.
- Add "Federated" timeline.
- Display "Admin" badge if logged in user is admin.
- Support sign-up notifications.
- Add "Mute author" to post dropdown menu at local and network timelines.

### Changed

- Redirect unauthanticated users from local timeline to landing page if timeline is locked.
- Convert instance name in welcome text into About page link.

### Removed

- Remove pre-FEP-0837 remote subscription previews.

### Fixed

- Don't reload notification list after navigating to notifications page.

## [2.8.0] - 2024-01-29

### Added

- Add ⚡ to the list of supported Bitcoin Lightning labels.
- Disable follow, unfollow, like and repost buttons while request is being processed.

### Fixed

- Remove "Follow" button from user's own profile page.
- Fix duplicate mentions in post subheader.

## [2.7.0] - 2024-01-12

### Added

- Add "Copy actor ID" menu item to profile menu (only for admins).
- Display reply indicator when replying to one's own post.
- Add "Hide image" button to images with content warning.
- Show lightbox when clicking on image attachment.
- Added alt text to attached images.
- Added "Repost with comment" to post menu.

### Changed

- Add loader to tag timeline.
- Change representation of an attachment of unknown type.
- Allow interactions with images in Gallery.

### Fixed

- Fix alignment of "Copy link to post" menu item.

## [2.6.0] - 2023-12-25

### Added

- Display "Follow" button to guests.
- Make background color of public About page customizable.
- Enable detection of preferred color scheme on About page.

### Changed

- Make multiple requests when refreshing follower status.

### Fixed

- Fix incorrect admin avatar size on About page.

## [2.5.0] - 2023-12-14

### Changed

- Display broken mentions as external links.

## [2.4.0] - 2023-11-16

### Added

- Update follower status automatically after following remote profile.

### Changed

- Use invoice creation date as a starting date for Monero Payment Request.

## [2.3.0] - 2023-11-07

### Added

- Display donation button if profile has LN address.
- Implement Monero Payment Requests.
- Allow to remove profile images.

### Changed

- Use single API call to identify payment sender.
- Migrate build system to Vite 3.
- Use different color when rendering external links.

### Fixed

- Display "Mute author" menu item if post is reposted.
- Fix position of "Show more profiles" button on profile directory page.

## [2.2.0] - 2023-10-22

### Added

- Add "Cancel" button to comment form.
- Allow users to edit their posts.

### Changed

- Convert "Copy link to post" button to a link.
- Unlock next page button on home timeline in case of error.
- Remove extra whitespace in posts without text.
- Remove extra whitespace around "Publish" button.
- Move preview button to the right of character counter.
- Display character counter only when less than 100 characters left.

### Fixed

- Hide payment description if recipient is remote account.
- Prevent sidebar from obscuring header.
- Fix router link on profile page.
- Fix incorrect remote subscription status.

## [2.1.0] - 2023-10-10

### Added

- Add "Copy link to post" item to post menu.
- Fetch subscriber profile when performing identification on Monero subscription page.

### Changed

- Increase gap between icon and text in post menu.
- Remove whitespace from entered alias in "Add alias" form.

### Fixed

- Fix vertical position of dropdown menus.
- Fix timeline loading error when post list is empty.
- Ignore cached invoice if sender or recipient differ from selected ones.

## [2.0.0] - 2023-10-02

### Removed

- Drop support for `PORT` environment variable.
- Drop support for `VUE_APP_BACKEND_URL` environment variable.

## [1.36.1] - 2023-09-28

### Added

- Add "Explore" link to landing page is local timeline is accessible to guests.

## [1.36.0] - 2023-09-19

### Added

- Enable payments to remote recipients.
- Submit post form on Ctrl+Enter.
- Make local timeline page accessible to guests.

### Changed

- Send signed activities to outbox.

## [1.35.0] - 2023-09-11

### Added

- Added "Mute author" to post dropdown menu.
- Added OpenGraph image.

### Changed

- Ignore response body of `/api/v1/accounts/send_activity` endpoint.
- Improve Monero wallet login form.

### Fixed

- Fix post dropdown menu styles.

## [1.34.0] - 2023-08-31

### Added

- Display follow request notifications.
- Display "No posts found" label when profile timeline is empty.
- Add "Lock account" checkbox to profile form.
- Implement follow request review process.

### Changed

- Changed style of "not found" messages.
- Add FEP-8b32 integrity proof to C2S activities.
- Don't send `params` parameter to `/api/v1/accounts/send_activity` endpoint.

### Fixed

- Fix test overflow in action element.
- Fix incorrect notification count after deletion of a post.

## [1.33.1] - 2023-08-20

### Fixed

- Fix button text alignment on landing page.

## [1.33.0] - 2023-08-17

### Changed

- Always verify status code of HTTP responses.

### Fixed

- Make dropdown menu items fully clickable.
- Prevent auto-suggestions from appearing on reply form opening.

## [1.32.0] - 2023-08-10

### Added

- Show admin contact on "About" page.
- Display a message when gallery is empty.
- Preview remote subscription options.

### Changed

- Increase size of headings on "About" page.

### Fixed

- Fix text overflow on "About" page.

## [1.31.1] - 2023-07-30

### Fixed

- Add `.m4v` extension to the list of supported media types.

## [1.31.0] - 2023-07-26

### Added

- Use new minisign identity proof generation algorithm.
- Redesign minisign identity proof generation page.
- Added gallery page.

### Changed

- Changed license ID to `AGPL-3.0-only`.
- Added canonicalization step to activity signing procedure.

### Fixed

- Prevent "Back" button from occluding post title on token page.

## [1.30.0] - 2023-07-18

### Fixed

- Fix position of list markers.

## [1.29.0] - 2023-07-05

### Added

- Display welcome message to new users.
- Display subscription expiration dates in subscriber list.

### Changed

- Make identity proof submission work with new API.
- Send chain ID to server when updating subscription parameters.

## [1.28.0] - 2023-06-26

### Added

- Featured posts.

### Changed

- Display error messages on minisign identity verification page.

### Fixed

- Fixed pagination button bug on profile page.

## [1.27.0] - 2023-06-13

### Added

- Added manifest.json and multi-resolution icons ([#10](https://codeberg.org/silverpill/mitra-web/pulls/10)).

### Changed

- Enlarge custom emojis without moving surrounding text.

### Fixed

- Fix emoji shortcode replacement regex.
- Fix mention auto-suggestion not working when domain part is present.

## [1.26.0] - 2023-06-04

### Added

- Display Mitra logo in favicon.
- Show loader when paying is being processed.

### Changed

- Make custom background visible in header.
- Update payment page to handle "completed" and "failed" invoice statuses.

### Fixed

- Fix indentation of list items in profile bio.
- Fix text overflow in avatar image upload input.

## [1.25.0] - 2023-05-25

### Added

- Show unresolved aliases on "Aliases" page.
- Add button for removing declared aliases.
- Allow to edit payment amount on subscription page.
- Show error message if invoice status is "underpaid".
- Auto-suggest mentions in post editor.

### Changed

- Update local timeline page to work with new API.
- Implement error handling for "add alias" operation.
- Rename "Aliases" page to "Identities".
- Send Monero chain ID when creating invoice.
- Set minimum payment amount to 0.001 XMR.

## [1.24.1] - 2023-05-15

### Fixed

- Fixed broken subscription detection when accessing subscription page as guest.
- Don't display subscribers with expired subscriptions in subscriber list.

## [1.24.0] - 2023-05-14

### Added

- Add subscription button to donation widget.
- Added SCSS variable for background image for easier customization.
- Allow to cancel payment.
- Show currency description on payment page (if available).

### Changed

- Changed build target to `es2015`.
- Build project with Vite instead of Vue CLI.
- Show donation buttons in the same order as profile fields.
- Scroll to the top when reloading home timeline.

### Fixed

- Show subscription button if blockchain integration is disabled.
- Don't show "Mute" action on user's own profile page.

### Deprecated

- `VUE_APP_BACKEND_URL` and `PORT` environment variables (replaced with `VITE_BACKEND_URL` and `VITE_PORT`).

## [1.23.0] - 2023-05-03

### Added

- Don't show disabled login options.
- Add option to disable content warnings.
- Support "Sign In With Monero".
- Added "Mute" and "Unmute" actions to profile menu ([#7](https://codeberg.org/silverpill/mitra-web/pulls/7)).

### Changed

- Use checkbox input to switch theme.

### Fixed

- Move content warning behind the header.
- Enabled theme auto-detection for unauthenticated users.

## [1.22.0] - 2023-04-22

### Added

- Detect preferred color scheme.
- Show loading indicator while attachment is being uploaded.
- Content warnings.
- List enabled authentication methods in "Settings".

### Changed

- Send preferred authentication method along with user data when creating new account.

### Fixed

- Fix update of unread notification counter.

## [1.21.0] - 2023-04-12

### Changed

- Adjusted block background color in dark mode.

## [1.20.0] - 2023-04-07

### Added

- Added "Aliases" page.
- Form for adding aliases.
- Store appearance settings on server.

### Changed

- Move dark mode toggle out of "Experiments" section.

## [1.19.0] - 2023-03-30

### Added

- Define CSS variables for color theme.
- Added dark mode.

### Changed

- Don't revoke auth token when handling timeline loading error.
- Show error message if invoice can not be created.

## [1.18.0] - 2023-03-21

### Added

- Add "Copy profile ID" item to profile menu if current user is admin.

### Changed

- Show better error message if HTTP status code is 413.

### Fixed

- Fixed automatic logout on authentication error.

## [1.17.0] - 2023-03-15

### Added

- Enabled audio and video uploads.

### Changed

- Show alert if publishing of reply fails.
- Show alert if attachment upload fails.

## [1.16.0] - 2023-03-08

### Added

- Render custom emojis in display names.
- Display player for audio attachments.

### Changed

- Use `/@username` routes by default.

### Fixed

- Fixed text overflow in post subheader.
- Prevent display name from shrinking too much in post headers and follow notifications.
- Log out if authentication error happens during timeline reload.

## [1.15.0] - 2023-02-27

### Added

- Show "Alias" badge on profile page if account has aliases.

### Changed

- Use `/feeds/users/{username}` path for user's Atom feed.
- Read error messages from `error_description` field instead of `message`.

## [1.14.0] - 2023-02-22

### Added

- Show current username in HTML page title.

### Changed

- Remove invisible characters from display names.
- Use `/api/v1/statuses/{status_id}/thread` API endpoint to load threads.
- Use `<input type="search">` for search bar.
- Changed custom emoji vertical alignment and size.
- Expect `/api/v1/statuses` to return status code 200.
- Insert application-name meta tag at build time.
- Disable post submission button while attachment is being uploaded.

## [1.13.0] - 2023-02-06

### Added

- Reload home timeline when clicking on "Home" button.

### Changed

- Improved username validation.
- Hide subscription settings page if user doesn't have permission to manage subscriptions.

### Fixed

- Restore payment details when navigating back to subscription payment page from another page.
- Disable visibility menu in reply if parent post is not public.

## [1.12.0] - 2023-01-26

### Added

- Enlarge custom emojis on hover.

### Changed

- Disabled posting and reposting if current user doesn't have `create_post` permission.

## [1.11.0] - 2023-01-23

### Added

- Show number of subscribers on subscription settings page.
- Render emojis when previewing post.

### Fixed

- Show full date and time in post timestamp tooltip.
- Show error message if profile details can't be updated.
- Set file name for follower/following list downloads.

## [1.10.0] - 2023-01-18

### Added

- Added "Experiments" section to Settings page (includes "Move Followers" feature).
- Show error message if moving of followers fails.
- Added "Import Follows" page.
- Display custom emojis.
- Show actor address in repost action tooltip.

### Changed

- Use `/api/v1/settings/move_followers` endpoint to move followers.

## [1.9.0] - 2023-01-08

### Added

- Added `/@username` routes for profile pages.
- Allowed to attach image from clipboard.
- Started using media limits provided by the backend.
- Send avatar and banner media types to server when updating profile info.

### Changed

- Changed text on Ethereum page.
- Not showing profile stats if profile is remote.
