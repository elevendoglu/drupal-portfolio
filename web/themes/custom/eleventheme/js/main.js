(function (Drupal, once) {
  Drupal.behaviors.eleventheme = {
    attach(context) {

      once('eleventheme-init', 'body', context).forEach(() => {
        console.log('Eleventheme JS loaded');
      });

    }
  };
})(Drupal, once);