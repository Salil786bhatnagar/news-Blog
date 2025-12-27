var express = require('express');
var router = express.Router();
var pool = require('./pool');
var upload = require('./multer');


/* GET admin login page. */
router.get('/adminLoginAPI', function (req, res, next) {
  res.render('adminLogin', { msg: '' });
});


/* GET user checkLogin API. */
router.post('/adminCheckLoginAPI', function (req, res, next) {
  pool.query("select * from admin where email=? AND password=?",
    [req.body.email, req.body.password],
    function (error, result) {
      if (error) {
        res.render('adminLogin', { msg: 'server error' });
      }
      else {
        if (result.length == 0) {
          res.render('adminLogin', { msg: 'Invalid emailid and Password' });
        }
        else {
          req.session.ADMIN = "Admin Name:" + result[0].admin_name + "" +
            "Admin Email:" + result[0].email + "" +
            "Admin Password:" + result[0].password

          res.render('adminDashboard', { data: req.session.ADMIN });
        }
      }

    })


});


/* GET home page. */
router.get('/adminLandingAPI', function (req, res, next) {
  if (req.session.ADMIN) {
    res.render('adminDashboard', { data: req.session.ADMIN });
  } else {
    res.redirect('/admin/adminLoginAPI');
  }

});

/* GET admin fetch user tabel data page. */
router.get('/adminUserTableAPI', function (req, res, next) {
  // if (req.session.user) {
  pool.query("select * from user_reg", function (error, result) {
    if (error) {
      res.render('admin-userTabale', { data: 'Server Error' });
    } else {
      if (result.length == 0) {
        res.render('admin-userTabale', { data: 'Data Not Found' });
      } else {
        res.render('admin-userTabale', { data: result });
      }
    }
  });
  // } else {
  //   res.redirect('/admin/adminLoginAPI');
  // }
});

// user logout
router.get('/adminlogout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.log("Error destroying session");
    }
    res.redirect('/admin/adminLoginAPI');
  });
});


/* Blog page api. */
router.get('/adminBlogsAPI', function (req, res, next) {
  res.render('adminBlogsForm', { data: '' });
  // if (req.session.ADMIN) {
  //   res.render('adminBlogsForm', { data: req.session.ADMIN });
  // } else {
  //   res.redirect('/admin/adminLoginAPI');
  // }

});

// Admin reg insert data api
router.post('/adminBlogInsertDataAPI', upload.single('image'), function (req, res, next) {
  pool.query('insert into  blogs(title,date,image,dis)values(?,?,?,?)',
    [req.body.title, req.body.date, req.file.originalname, req.body.dis], function (error, result) {
      if (error) {
        res.render('adminBlogsForm', { data: 'Record fail...' });
      }
      else {
        res.render('adminBlogsForm', { data: 'Blog Submit Successfully' });
      }
    })
});








/* current news page api. */
router.get('/adminCurrentBlogsAPI', function (req, res, next) {
  res.render('adminCurrentNewsForm', { data: '' });
  // if (req.session.ADMIN) {
  //   res.render('adminBlogsForm', { data: req.session.ADMIN });
  // } else {
  //   res.redirect('/admin/adminLoginAPI');
  // }

});

// Admin current news insert data api
router.post('/adminCurrentInsertDataAPI', upload.single('image'), function (req, res, next) {
  pool.query('insert into  current_news(title,date,image,dis)values(?,?,?,?)',
    [req.body.title, req.body.date, req.file.originalname, req.body.dis], function (error, result) {
      if (error) {
        res.render('adminCurrentNewsForm', { data: 'Record fail...' });
      }
      else {
        res.render('adminCurrentNewsForm', { data: 'Current blog Submit Successfully' });
      }
    })
});





/* latest news page api. */
router.get('/adminLatestBlogsAPI', function (req, res, next) {
  res.render('adminLatestNewsForm', { data: '' });
  // if (req.session.ADMIN) {
  //   res.render('adminBlogsForm', { data: req.session.ADMIN });
  // } else {
  //   res.redirect('/admin/adminLoginAPI');
  // }

});

// Admin latest news insert data api
router.post('/adminLatestNewsInsertDataAPI', upload.single('image'), function (req, res, next) {
  pool.query('insert into latest_news(title,date,image,dis)values(?,?,?,?)',
    [req.body.title, req.body.date, req.file.originalname, req.body.dis], function (error, result) {
      if (error) {
        res.render('adminLatestNewsForm', { data: 'Record fail...' });
      }
      else {
        res.render('adminLatestNewsForm', { data: 'Current blog Submit Successfully' });
      }
    })
});




/* polities news page api. */
router.get('/adminPolitiesBlogsAPI', function (req, res, next) {
  res.render('adminPolitiesNewsForm', { data: '' });
  // if (req.session.ADMIN) {
  //   res.render('adminBlogsForm', { data: req.session.ADMIN });
  // } else {
  //   res.redirect('/admin/adminLoginAPI');
  // }

});


// Admin Polities  news insert data api
router.post('/adminPolitiesNewsInsertDataAPI', upload.single('image'), function (req, res, next) {
  pool.query('insert into politics_news (title,date,image,dis)values(?,?,?,?)',
    [req.body.title, req.body.date, req.file.originalname, req.body.dis], function (error, result) {
      if (error) {
        res.render('adminPolitiesNewsForm', { data: 'Record fail...' });
      }
      else {
        res.render('adminPolitiesNewsForm', { data: 'Current blog Submit Successfully' });
      }
    })
});


// user view singal fetch data 

router.get('/userViewData', function (req, res, next) {
  // res.render('userShowViewData', { data: ""});
  pool.query('select * from user_reg where id=?', [req.query.u_id], function (error, result) {
    if (error) {
      res.render('userShowViewData', { data: 'server error' });
    }
    else {
      if (result.length == 0) {
        res.render('userShowViewData', { data: 'Record Not Found' });
      }
      else {
        res.render('userShowViewData', { data: result[0] });

      }

    }
  });
});


// user singal fetch data in user form 

router.get('/updateUserData', function (req, res, next) {
  // res.render('userShowViewData', { data: ""});
  pool.query('select * from user_reg where id=?', [req.query.edit_id], function (error, result) {
    if (error) {
      res.render('userEditFormData', { data: [], msg: 'server error' });
    }
    else {
      if (result.length == 0) {
        res.render('userEditFormData', { data: [], msg: 'Record Not Found' });
      }
      else {
        res.render('userEditFormData', { data: result[0], msg: '' });

      }

    }
  });
});


// User update data api
router.post('/userEditData', upload.single('image'), function (req, res) {
  const {
    edit_id,
    name,
    lname,
    address,
    contact,
    gender,
    email,
    password
  } = req.body;

  let image = req.file ? req.file.filename : null;

  let updateQuery;
  let values;

  if (image) {
    updateQuery = `
      UPDATE user_reg 
      SET name=?, lname=?, address=?, contact=?, gender=?, email=?, password=?, image=? 
      WHERE id=?
    `;
    values = [name, lname, address, contact, gender, email, password, image, edit_id];
  } else {
    updateQuery = `
      UPDATE user_reg 
      SET name=?, lname=?, address=?, contact=?, gender=?, email=?, password=?
      WHERE id=?
    `;
    values = [name, lname, address, contact, gender, email, password, edit_id];
  }

  pool.query(updateQuery, values, function (error, result) {
    if (error) {
      console.error('Update Error:', error);
      res.render('userShowViewData', { msg: 'Update failed', data: req.body });
    } else {
      res.redirect('/admin/adminUserTableAPI');
    }
  });
});



// user Delete data api
// user delete Data call API
router.get('/userdelete_Data', (req, res) => {
  const userId = req.query.edit_id;

  pool.query('DELETE FROM user_reg WHERE id = ?', [userId], function (error, result) {
    if (error) {
      console.error(error);
    } else {
      console.log("Deleted user with ID:", userId);
    }
    res.redirect('/admin/adminUserTableAPI');
  });
});



// user total user, male and female api call
router.get('/user_genderStatus', function (req, res) {
  pool.query(`
      SELECT COUNT(*) AS total_users, SUM(CASE WHEN gender = 'Male' THEN 1 ELSE 0 END) AS total_male, SUM(CASE WHEN gender = 'Female' THEN 1 ELSE 0 END) AS total_female FROM user_reg;
    `, function (error, results) {
    if (error) {
      console.error("🔥 Error in /user_genderStatus:", error);
      return res.status(500).json({ error: 'Something went wrong' });
    }
    res.json(results[0]);
  });
});







/* GET error page API. */
router.get('/*', function (req, res, next) {
  res.render('404');
});


module.exports = router;
