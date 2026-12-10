const NEWS = [
    {
        Image: 'media/News-1',
        title: 'The Ultimate Guide to Digital Transformation for Small...',
        description: 'Embracing digital transformation is essential for small businesses seeking growth and resilience...'
    },

    {
        Image: 'media/News-2',
        title: 'Why Cloud Solutions Are the Backbone of Modern Enterprises<',
        description: 'Cloud technologies offer flexibility, security, and scalability for all types of organizations.Learn how cloud solutions...',

    },

    {
        Image: 'media/News-3',
        title: 'Why Cloud Solutions Are the Backbone of Modern Enterprises',
        description: 'Cloud technologies offer flexibility, security, and scalability for all types of organizations. Learn how cloud solutions...'
    },

    {
        Image: 'media/News-4',
        title: 'Data-Driven Decisions: Leveraging Analytics in Your Company',
        description: 'Transform your business with data-driven insights that guide smarter decision-making. See how adopting analytics...'
    },

    {
        Image: 'media/News-5',
        title: 'Cybersecurity Essentials Every Business Should Know',
        description: 'Protecting your digital assets is critical in a connected world. Uncover the most important cybersecurity practices...',

    },

    {
        Image: 'media/News-6',
        title: 'Remote Work Revolution: Tools and Tips for Seamless...',
        description: 'Remote work is here to stay, and with the right tools, your team can thrive from anywhere.',
    },

    {
        Image: 'media/News-7',
        title: 'From Paper to Pixel: Digitizing Your Business Processes',
        description: 'Transitioning from manual to digital processes reduces errors and accelerates workflows.'
    },

    {
        Image: 'media/News-8',
        title: 'Customer Experience in the Digital Age: Best Practices to Stand Out',
        description: 'Digital tools allow you to personalize and enhance customer interactions. Learn how to deliver outstanding...',

    },

    {
        Image: 'media/News-9',
        title: 'Overcoming the Challenges of Digital Adoption in Traditional...',
        description: 'Adopting new technologies can be daunting for established industries. Explore practical solutions for managing resistance...'
    },

]


console.log(NEWS);

NEWS.forEach((element) =>{
console.log(element.title);

});

let titles = document.querySelectorAll('h3');


console.log(titles)


titles.forEach((title) =>{
    title.style.color = 'red';
})

