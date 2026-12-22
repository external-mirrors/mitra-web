import {
  createRouter,
  createWebHistory,
  RouteLocationNormalized,
  RouteLocationRaw,
  RouteRecordRaw,
} from "vue-router"

import { Permissions } from "@/api/users"
import { useGuards } from "@/composables/guards"
import { useInstanceInfo } from "@/composables/instance"
import { useCurrentUser } from "@/composables/user"

import AboutPage from "@/views/About.vue"
import Admin from "@/views/Admin.vue"
import AdminInviteCodeList from "@/views/AdminInviteCodeList.vue"
import AdminUserList from "@/views/AdminUserList.vue"
import BookmarkList from "@/views/BookmarkList.vue"
import CustomFeedList from "@/views/CustomFeedList.vue"
import CustomFeedSourceList from "@/views/CustomFeedSourceList.vue"
import CustomFeedTimeline from "@/views/CustomFeedTimeline.vue"
import EthereumPage from "@/views/Ethereum.vue"
import ExplorePage from "@/views/Explore.vue"
import FollowRequestList from "@/views/FollowRequestList.vue"
import Gallery from "@/views/Gallery.vue"
import GroupForm from "@/views/GroupForm.vue"
import GroupList from "@/views/GroupList.vue"
import GroupMemberList from "@/views/GroupMemberList.vue"
import GroupTimeline from "@/views/GroupTimeline.vue"
import HomeTimeline from "@/views/HomeTimeline.vue"
import IdentityProof from "@/views/IdentityProof.vue"
import ImportFollowers from "@/views/ImportFollowers.vue"
import ImportFollows from "@/views/ImportFollows.vue"
import LandingPage from "@/views/LandingPage.vue"
import MoveFollowers from "@/views/MoveFollowers.vue"
import MuteList from "@/views/MuteList.vue"
import NotificationList from "@/views/NotificationList.vue"
import ProfileAliases from "@/views/ProfileAliases.vue"
import ProfileDirectory from "@/views/ProfileDirectory.vue"
import ProfileView from "@/views/Profile.vue"
import ProfileForm from "@/views/ProfileForm.vue"
import PostDetail from "@/views/PostDetail.vue"
import PublicTimeline from "@/views/PublicTimeline.vue"
import SettingsPage from "@/views/Settings.vue"
import SettingsSessions from "@/views/SettingsSessions.vue"
import TagTimeline from "@/views/TagTimeline.vue"
import SearchResultList from "@/views/SearchResultList.vue"
import SubscriberView from "@/views/Subscriber.vue"
import SubscriptionPage from "@/views/SubscriptionPage.vue"
import SubscriptionsSettings from "@/views/SubscriptionsSettings.vue"

async function defaultGuard(to: RouteLocationNormalized): Promise<RouteLocationRaw | void> {
  const { loadInstanceInfo } = useInstanceInfo()
  const instanceInfoLoader = loadInstanceInfo()
  const { isAuthenticated } = useCurrentUser()
  const isUserAuthenticated = await isAuthenticated()
  await instanceInfoLoader
  // Guards that use meta parameters
  const onlyGuest = to.matched.some((record) => {
    return record.meta?.onlyGuest
  })
  const onlyAuthenticated = to.matched.some((record) => {
    return record.meta?.onlyAuthenticated
  })
  if (onlyGuest && isUserAuthenticated) {
    return { name: "home" }
  } else if (onlyAuthenticated && !isUserAuthenticated) {
    return { name: "landing-page" }
  }
}

function adminGuard(): boolean {
  const { isAdmin } = useCurrentUser()
  return isAdmin()
}

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "landing-page",
    component: LandingPage,
    meta: { onlyGuest: true },
  },
  {
    path: "/about",
    name: "about",
    component: AboutPage,
    meta: { },
  },
  {
    path: "/ethereum",
    name: "ethereum",
    component: EthereumPage,
    meta: { onlyGuest: true },
  },
  {
    path: "/home",
    name: "home",
    component: HomeTimeline,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/local",
    name: "local",
    component: PublicTimeline,
    meta: { },
    beforeEnter: () => {
      const { currentUser } = useCurrentUser()
      const { instance } = useInstanceInfo()
      if (
        currentUser.value !== null ||
        instance.value?.configuration.timelines_access.live_feeds.local === "public"
      ) {
        return true
      }
      // Redirect if not allowed to view
      return { name: "landing-page" }
    },
  },
  {
    path: "/federated",
    name: "known-network",
    component: PublicTimeline,
    meta: { onlyAuthenticated: true },
    beforeEnter: () => {
      const { canViewFederatedTimeline } = useGuards()
      if (canViewFederatedTimeline()) {
        return true
      }
      return { name: "home" }
    },
  },
  {
    path: "/post/:postId",
    name: "post",
    component: PostDetail,
    meta: { },
  },
  {
    path: "/tag/:tagName",
    name: "tag",
    component: TagTimeline,
    meta: { },
  },
  {
    path: "/custom-feeds",
    name: "custom-feed-list",
    component: CustomFeedList,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/custom-feed/:feedId",
    name: "custom-feed",
    component: CustomFeedSourceList,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/custom-feed/:feedId/timeline",
    name: "custom-feed-timeline",
    component: CustomFeedTimeline,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/explore",
    name: "explore",
    component: ExplorePage,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/notifications",
    name: "notifications",
    component: NotificationList,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/profile/:profileId",
    name: "profile",
    component: ProfileView,
    meta: { },
  },
  {
    path: "/@:acct",
    name: "profile-by-acct",
    component: ProfileView,
    meta: { },
  },
  {
    path: "/profile/:profileId/subscription",
    name: "profile-subscription",
    component: SubscriptionPage,
    meta: { },
  },
  {
    path: "/@:acct/subscription",
    name: "profile-subscription-by-acct",
    component: SubscriptionPage,
    meta: { },
  },
  {
    path: "/profile/:profileId/gallery",
    name: "profile-gallery",
    component: Gallery,
    meta: { },
  },
  {
    path: "/@:acct/gallery",
    name: "profile-gallery-by-acct",
    component: Gallery,
    meta: { },
  },
  {
    path: "/subscriber/:profileId",
    name: "subscriber",
    component: SubscriberView,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/profile-directory",
    name: "profile-directory",
    component: ProfileDirectory,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/search",
    name: "search",
    component: SearchResultList,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/follow-requests/:tabName(incoming|outgoing)",
    name: "follow-request-list",
    component: FollowRequestList,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/mutes",
    name: "mute-list",
    component: MuteList,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/bookmarks",
    name: "bookmark-list",
    component: BookmarkList,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/settings",
    name: "settings",
    component: SettingsPage,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/settings/profile",
    name: "settings-profile",
    component: ProfileForm,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/settings/aliases",
    name: "settings-aliases",
    component: ProfileAliases,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/settings/identity-proof",
    name: "identity-proof",
    component: IdentityProof,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/settings/import-followers",
    name: "import-followers",
    component: ImportFollowers,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/settings/import-follows",
    name: "import-follows",
    component: ImportFollows,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/settings/move-followers",
    name: "move-followers",
    component: MoveFollowers,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/settings/sessions",
    name: "settings-sessions",
    component: SettingsSessions,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/subscriptions/settings",
    name: "subscriptions-settings",
    component: SubscriptionsSettings,
    meta: { onlyAuthenticated: true },
    beforeEnter: () => {
      const { ensureCurrentUser } = useCurrentUser()
      return ensureCurrentUser()
        .role.permissions_names
        .includes(Permissions.ManageSubscriptionOptions)
    },
  },
  {
    path: "/groups/:tabName(following|moderating)",
    name: "group-list",
    component: GroupList,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/groups/create",
    name: "group-create",
    component: GroupForm,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/groups/:groupId",
    name: "group-timeline",
    component: GroupTimeline,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/groups/:groupId/:tabName(members|followers|requests)",
    name: "group-member-list",
    component: GroupMemberList,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/groups/:groupId/edit",
    name: "group-edit",
    component: GroupForm,
    meta: { onlyAuthenticated: true },
  },
  {
    path: "/admin",
    name: "admin",
    component: Admin,
    meta: { onlyAuthenticated: true },
    beforeEnter: adminGuard,
  },
  {
    path: "/admin/invites",
    name: "admin-invite-codes",
    component: AdminInviteCodeList,
    meta: { onlyAuthenticated: true },
    beforeEnter: adminGuard,
  },
  {
    path: "/admin/users",
    name: "admin-users",
    component: AdminUserList,
    meta: { onlyAuthenticated: true },
    beforeEnter: adminGuard,
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: { name: "home" },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(defaultGuard)

export default router
