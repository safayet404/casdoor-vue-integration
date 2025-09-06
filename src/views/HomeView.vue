<script setup>
import { useLogto } from '@logto/vue'
import { ref } from 'vue'

const { signIn, signOut, isAuthenticated, fetchUserInfo, getAccessToken } = useLogto()

const onClickSignIn = () => signIn('http://localhost:5173/callback')
const onClickSignOut = () => signOut('http://localhost:5173/')

const user = ref()
const token = ref()

if (isAuthenticated.value) {
  fetchUserInfo().then((res) => {
    user.value = res
  })
}

getAccessToken('https://default.logto.app/api').then((res) => {
  token.value = res
})
</script>

<template>
  <div v-if="isAuthenticated">
    <div>Signed In</div>

    <div @click="onClickSignOut">Logout</div>
  </div>

  <div v-else @click="onClickSignIn">Sign in</div>

  <div v-if="isAuthenticated && user">
    <ul v-for="value in user" v-bind:key="key">
      <li>{{ key }}</li>

      <li>token : {{ token }}</li>

      <li>
        {{ typeof value === 'string' ? value : JSON.stringify(value) }}
      </li>
    </ul>
  </div>
</template>
