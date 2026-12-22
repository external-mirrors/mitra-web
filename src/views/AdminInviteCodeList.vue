<template>
  <sidebar-layout>
    <template #content>
      <h1 class="content-header">
        {{ $t('admin.invite_codes.invite_codes') }}
      </h1>
      <form class="create-invite-code" @submit.prevent="onCreateInviteCode">
        <input
          type="text"
          :placeholder="$t('admin.invite_codes.note_optional')"
          v-model.trim="inviteNote"
        >
        <button type="submit" class="btn">
          {{ $t('admin.invite_codes.generate') }}
        </button>
      </form>
      <table v-if="!isLoading && inviteCodes.length > 0" class="invite-code-list">
        <thead>
          <tr>
            <th>{{ $t('admin.invite_codes.code') }}</th>
            <th>{{ $t('admin.invite_codes.note') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="inviteCode in inviteCodes"
            :key="inviteCode.code"
          >
            <td><code>{{ inviteCode.code }}</code></td>
            <td>{{ inviteCode.note || '-' }}</td>
          </tr>
        </tbody>
      </table>
      <loader v-if="isLoading"></loader>
    </template>
  </sidebar-layout>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue"
import { useI18n } from "vue-i18n"

import {
  adminCreateInviteCode,
  adminGetInviteCodes,
  InviteCode,
} from "@/api/admin"
import Loader from "@/components/Loader.vue"
import SidebarLayout from "@/components/SidebarLayout.vue"
import { useTitle } from "@/composables/title"
import { useCurrentUser } from "@/composables/user"

const { t } = useI18n({ useScope: "global" })
const { ensureAuthToken } = useCurrentUser()
const { setPageTitle } = useTitle()

const inviteNote = ref<string>("")
const inviteCodes = ref<InviteCode[]>([])
const isLoading = ref(false)

async function onCreateInviteCode() {
  isLoading.value = true
  const inviteCode = await adminCreateInviteCode(
    ensureAuthToken(),
    inviteNote.value || null,
  )
  inviteCodes.value.unshift(inviteCode)
  isLoading.value = false
}

onMounted(async () => {
  setPageTitle(t("admin.invite_codes.invite_codes"))
  isLoading.value = true
  inviteCodes.value = await adminGetInviteCodes(ensureAuthToken())
  isLoading.value = false
})
</script>

<style scoped lang="scss">
@import "../styles/layout";
@import "../styles/mixins";
@import "../styles/theme";

.content-header {
  @include content-list-header;

  font-size: inherit;
}

.create-invite-code {
  @include content-form;

  align-items: normal;
  flex-direction: row;
  margin-bottom: $block-outer-padding;
}

.invite-code-list {
  @include content-table;
}

.loader {
  margin: $block-outer-padding auto;
}
</style>
