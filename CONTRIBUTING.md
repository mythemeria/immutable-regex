# How To Contribute

If you're reading this, it means you're interested in helping me work on this project, which makes you really cool.

This is still a very small project so I'd appreciate as much help as I can get, and you're free to add whatever features you think would improve this extension. However, please try to lean towards designing any addition features not already planned in a modular way. I intend to make the extension view highly configurable so you can hide any functionality you don't use.

### Coding Style Guide

Please match my coding style as much as you can. In particular:

* Avoid heavily nested functions
* Avoid semicolons
* Make sure variables are typed
* Use a 2 space tab for indentation
* Avoid frequent changes in indentation level because I find it hard to read

For example:

```ts
// good!!
function doSomething(thingIsTrue: boolean): string {
  if (thingIsTrue) return "thing is true"
  return "thing is false"
}
```

is preferable to

```ts
/*
 * not a fan of this
 */
function doSomething(
    thingIsTrue
) {

    if (thingIsTrue) {
        return "thing is true";
    } else {
        return "thing is false";
    }
    
}
```

It's ok if you don't feel like doing this but understand I will change it to make it more readable for me.

### Some other things

* Document as you go! I would prefer a .md file describing functionality over a heavily commented .ts file.
* Use descriptive variable names and try to be consistent with naming things, eg if the same sort of thing is called "panel" in most places then it should always be named that.
* I would like to focus on making the extension very utilitarian so don't add fancy js/ts style stuff.
* If you know how to put the html in a different file please tell me lol