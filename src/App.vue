<script>
export default {
  name: 'App',
  methods: {
    login() {
      window.location.href = this.getSigninUrl()
    },
    signup() {
      window.location.href = this.getSignupUrl()
    },
  },
}
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />
    <div class="wrapper">
      <HelloWorld msg="You did it!" />
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <button @click="login">Login</button>
        <button @click="signup">Sign Up</button>
      </nav>
    </div>
  </header>
  <RouterView />
</template>
