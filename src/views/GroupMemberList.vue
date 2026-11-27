<template>
  <sidebar-layout>
    <template #content>
      <div v-if="group" class="group-info">
        <router-link
          :to="{ name: 'group-timeline', params: { groupId: group.id } }"
        >
          {{ group.getDisplayName() }}
        </router-link>
      </div>
      <div
        v-if="group && canManageGroup()"
        class="tab-bar"
      >
        <a
          class="tab"
          :class="{ active: tabName === 'members' }"
          @click="switchTab('members')"
        >
          {{ $t('groups.members') }}
        </a>
        <a
          v-if="group.group_type === 'private'"
          class="tab"
          :class="{ active: tabName === 'requests' }"
          @click="switchTab('requests')"
        >
          {{ $t('groups.requests') }}
        </a>
        <a
          class="tab"
          :class="{ active: tabName === 'followers' }"
          @click="switchTab('followers')"
        >
          {{ $t('groups.followers') }}
        </a>
      </div>
      <div
        v-if="!isLoading && tabName === 'members' && members.length === 0"
        class="content-message"
      >
        {{ $t('groups.group_members_are_not_known') }}
      </div>
      <div
        v-if="tabName === 'members'"
        class="profile-list"
      >
        <router-link
          v-for="member in members"
          :key="member.account.id"
          :to="getActorLocation('profile', member.account)"
        >
          <profile-list-item :profile="member.account">
            <template #profile-actions>
              <div class="member-info">
                {{ getAffiliationDisplay(member.affiliation) }}
              </div>
              <button
                v-if="canManageGroup() && member.affiliation === 'member'"
                class="icon"
                :title="$t('groups.remove_member')"
                @click.prevent="onRemoveMember(member.account)"
              >
                <icon-remove></icon-remove>
              </button>
            </template>
          </profile-list-item>
        </router-link>
      </div>
      <div
        v-else-if="tabName === 'followers'"
        class="profile-list"
      >
        <router-link
          v-for="profile in followers"
          :key="profile.id"
          :to="getActorLocation('profile', profile)"
        >
          <profile-list-item :profile="profile"></profile-list-item>
        </router-link>
        <button
          v-if="followersNextPageUrl"
          class="btn secondary next-btn"
          @click="loadFollowersPage()"
        >
          {{ $t('profile_list.show_more_users') }}
        </button>
      </div>
      <div
        v-else-if="tabName === 'requests'"
        class="profile-list"
      >
        <router-link
          v-for="profile in requests"
          :key="profile.id"
          :to="getActorLocation('profile', profile)"
        >
          <profile-list-item :profile="profile">
            <template #profile-actions>
              <button
                class="icon"
                :title="$t('groups.accept_membership_request')"
                @click.prevent="onAcceptMembershipRequest(profile.id)"
              >
                <icon-check></icon-check>
              </button>
              <button
                class="icon"
                :title="$t('groups.reject_membership_request')"
                @click.prevent="onRejectMembershipRequest(profile.id)"
              >
                <icon-remove></icon-remove>
              </button>
            </template>
          </profile-list-item>
        </router-link>
        <button
          v-if="requestsNextPageUrl"
          class="btn secondary next-btn"
          @click="loadRequestsPage()"
        >
          {{ $t('groups.show_more_requests') }}
        </button>
      </div>
      <loader v-if="isLoading"></loader>
    </template>
  </sidebar-layout>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue"
import { useI18n } from "vue-i18n"
import { useRoute, useRouter } from "vue-router"

import {
  getGroupFollowers,
  getGroupMembers,
  getGroupMembershipRequests,
  acceptMembershipRequest,
  rejectMembershipRequest,
  removeGroupMember,
  Affiliation,
} from "@/api/groups"
import { getProfile, Profile, ProfileWrapper } from "@/api/users"
import IconRemove from "@/assets/feather/x.svg?component"
import IconCheck from "@/assets/feather/check.svg?component"
import Loader from "@/components/Loader.vue"
import ProfileListItem from "@/components/ProfileListItem.vue"
import SidebarLayout from "@/components/SidebarLayout.vue"
import { useActorHandle } from "@/composables/handle"
import { useTitle } from "@/composables/title"
import { useCurrentUser } from "@/composables/user"

const route = useRoute()
const router = useRouter()
const { t } = useI18n({ useScope: "global" })
const { getActorLocation } = useActorHandle()
const { ensureAuthToken, ensureCurrentUser } = useCurrentUser()
const { setPageTitle } = useTitle()

const tabName = ref<"members" | "followers" | "requests">("members")
const group = ref<ProfileWrapper | null>(null)
const currentUserAffiliation = ref<"admin" | "member" | "none">("none")
const members = ref<Affiliation[]>([])
const followers = ref<Profile[]>([])
const followersNextPageUrl = ref<string | null>(null)
const requests = ref<Profile[]>([])
const requestsNextPageUrl =  ref<string | null>(null)
const isLoading = ref(false)

function getAffiliationDisplay(affiliation: "admin" | "member"): string {
  return t(`groups.affiliation_${affiliation}`)
}

async function switchTab(name: "members" | "followers" | "requests") {
  router.push({ name: "group-member-list", params: { tabName: name } })
}

function canManageGroup(): boolean {
  return currentUserAffiliation.value === "admin"
}

async function loadFollowersPage() {
  if (group.value === null) {
    return
  }
  isLoading.value = true
  const authToken = ensureAuthToken()
  const page = await getGroupFollowers(
    authToken,
    group.value.id,
    followersNextPageUrl.value ?? undefined,
  )
  followers.value.push(...page.profiles)
  followersNextPageUrl.value = page.nextPageUrl
  isLoading.value = false
}

async function onRemoveMember(member: Profile) {
  if (group.value === null) {
    return
  }
  const memberName = (new ProfileWrapper(member)).getDisplayName()
  if (confirm(t("groups.you_want_to_remove_from_group", { name: memberName }))) {
    isLoading.value = true
    const authToken = ensureAuthToken()
    await removeGroupMember(authToken, group.value.id, member.id)
    members.value = members.value.filter((affiliation) => affiliation.account.id !== member.id)
    isLoading.value = false
  }
}

async function loadRequestsPage() {
  if (group.value === null) {
    return
  }
  isLoading.value = true
  const authToken = ensureAuthToken()
  const page = await getGroupMembershipRequests(
    authToken,
    group.value.id,
    requestsNextPageUrl.value ?? undefined,
  )
  requests.value.push(...page.profiles)
  requestsNextPageUrl.value = page.nextPageUrl
  isLoading.value = false
}

async function onAcceptMembershipRequest(profileId: string) {
  if (group.value === null) {
    return
  }
  const authToken = ensureAuthToken()
  await acceptMembershipRequest(
    authToken,
    group.value.id,
    profileId,
  )
  requests.value = requests.value.filter((profile) => profile.id !== profileId)
}

async function onRejectMembershipRequest(profileId: string) {
  if (group.value === null) {
    return
  }
  const authToken = ensureAuthToken()
  await rejectMembershipRequest(
    authToken,
    group.value.id,
    profileId,
  )
  requests.value = requests.value.filter((profile) => profile.id !== profileId)
}

onMounted(async () => {
  setPageTitle(t("groups.group"))
  tabName.value = route.params.tabName as "members" | "followers" | "requests"
  isLoading.value = true
  const authToken = ensureAuthToken()
  const _group = await getProfile(
    authToken,
    route.params.groupId as string,
  )
  group.value = new ProfileWrapper(_group)
  setPageTitle(group.value.getDisplayName())
  const _members = await getGroupMembers(authToken, group.value.id)
  const currentUserMembership = _members
    .find(member => member.account.id === ensureCurrentUser().id)
  currentUserAffiliation.value = currentUserMembership?.affiliation ?? "none"
  if (tabName.value === "members") {
    members.value = _members
  } else if (tabName.value === "followers") {
    await loadFollowersPage()
  } else if (tabName.value === "requests") {
    await loadRequestsPage()
  }
  isLoading.value = false
})
</script>

<style scoped lang="scss">
@import "../styles/layout";
@import "../styles/mixins";
@import "../styles/theme";

.group-info {
  @include content-message;

  margin-bottom: $block-outer-padding;
}

.tab-bar {
  @include tab-bar;

  flex-grow: 1;
  margin-bottom: $block-outer-padding;
}

.content-message {
  @include content-message;

  margin-bottom: $block-outer-padding;
}

.profile-list {
  display: flex;
  flex-direction: column;
  gap: $block-outer-padding;
}

.profile {
  @include block-icon;

  .member-info {
    @include badge;
  }
}

.loader {
  margin: $block-outer-padding auto;
}
</style>
