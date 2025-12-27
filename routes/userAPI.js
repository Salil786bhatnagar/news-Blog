var express = require('express');
var router = express.Router();
var pool = require('./pool');
var upload = require('./multer');

// user Registraion api call

router.get('/userReg', function (req, res, next) {
    res.render('userRegistration', { msg: '' });
});

router.post('/userRegInsertAPI', upload.single('image'), function (req, res, next) {
    pool.query('insert into user_reg(name,lname,address,contact,image,gender,email,password)values(?,?,?,?,?,?,?,?)', [req.body.name, req.body.lname, req.body.address,
    req.body.contact, req.file.originalname, req.body.gender, req.body.email, req.body.password], function (error, result) {
        if (error) {
            res.render('userRegistration', { msg: 'Record fail...' });
        }
        else {
            res.render('userLogin', { msg: 'Record Submit Successfully' });
        }
    })
});


/* GET Login page API. */
router.get('/userLoginAPI', function (req, res, next) {
    res.render('userLogin', { msg: '' });
});


/* GET user checkLogin API. */
router.post('/userCheckLoginAPI', function (req, res, next) {
    pool.query("select * from user_reg where email=? AND password=?",
        [req.body.email, req.body.password],
        function (error, result) {
            if (error) {
                res.render('userLogin', { msg: 'server error' });
            }
            else {
                if (result.length == 0) {
                    res.render('userLogin', { msg: 'Invalid emailid and Password' });
                }
                else {
                    req.session.user = result[0];
                    res.redirect('userLandingAPI');
                }
            }

        })


});

// user logout
router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.log("Error destroying session");
        }
        res.redirect('/userLoginAPI');
    });
});


/* GET user Landing page API. */
// router.get('/userLandingAPI', function (req, res, next) {
//     res.render('landingPage');
// });


// /* GET user fetch blog data. */

// router.get('/userLandingAPI', (req, res) => {
//     // if (req.session.user) {
//     //     res.render('landingPage', { data: req.session.user });
//     // } else {
//     //     res.redirect('/userLoginAPI');
//     // }

//     pool.query("select * from blogs", function (error, result) {
//         if (error) {
//             res.render('landingPage', { data: 'Server Error', curData: [] });
//         } else {
//             if (result.length == 0) {
//                 res.render('landingPage', { data: 'Data Not Found', curData: [] });
//             } else {
//                 res.render('landingPage', { data: result, curData: [] });
//             }
//         }
//     });

//     pool.query("select * from current_news", function (error, result) {
//         if (error) {
//             res.render('landingPage', { data: [], curData: 'Server Error' });
//         } else {
//             if (result.length == 0) {
//                 res.render('landingPage', { data: [], curData: 'Data Not Found' });
//             } else {
//                 res.render('landingPage', { data: [], curData: result });
//             }
//         }
//     });
// });


router.get('/userLandingAPI', (req, res) => {
    let blogData = [];
    let currentNewsData = [];
    let latestNewsData = [];
    let politicsNewsData = [];

    // Fetch blogs
    pool.query("SELECT * FROM blogs", function (error, result1) {
        if (error) {
            blogData = [];
        } else {
            blogData = result1;
        }

        // Fetch current news
        pool.query("SELECT * FROM current_news", function (error, result2) {
            if (error) {
                currentNewsData = [];
            } else {
                currentNewsData = result2;
            }

            // Fetch latest news
            pool.query("SELECT * FROM latest_news limit 2", function (error, result3) {
                if (error) {
                    latestNewsData = [];
                } else {
                    latestNewsData = result3;
                }

                // Fetch politics news
                pool.query("SELECT * FROM politics_news", function (error, result4) {
                    if (error) {
                        politicsNewsData = [];
                    } else {
                        politicsNewsData = result4;
                    }

                    // ✅ Render page once all data is fetched
                    res.render('landingPage', {
                        data: blogData,
                        curData: currentNewsData,
                        latestData: latestNewsData,
                        politicsData: politicsNewsData
                    });
                });
            });
        });
    });
});




/* GET user category page API. */
router.get('/userCategoryAPI', function (req, res, next) {
    if (req.session.user) {
        res.render('categoryPage', { data: req.session.user });
    } else {
        res.redirect('/userLoginAPI');
    }
});


/* GET user contact page API. */
router.get('/userContactAPI', function (req, res, next) {
    if (req.session.user) {
        res.render('contactPage', { data: req.session.user });
    } else {
        res.redirect('/userLoginAPI');
    }
});




/* GET error page API. */
router.get('/*', function (req, res, next) {
    res.render('404');
});



module.exports = router;
