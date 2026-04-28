/**
 * Centralised string messages — keeps API responses consistent.
 */

module.exports = {
  // Auth
  AUTH_REGISTER_SUCCESS:  'Account created successfully',
  AUTH_LOGIN_SUCCESS:     'Logged in successfully',
  AUTH_LOGOUT_SUCCESS:    'Logged out successfully',
  AUTH_REFRESH_SUCCESS:   'Token refreshed successfully',
  AUTH_INVALID_CREDS:     'Invalid email or password',
  AUTH_INVALID_TOKEN:     'Invalid or expired token',
  AUTH_NO_TOKEN:          'No authentication token provided',
  AUTH_TOKEN_EXPIRED:     'Token has expired, please login again',
  AUTH_REFRESH_INVALID:   'Invalid refresh token',

  // Users
  USER_FETCHED:           'User fetched successfully',
  USERS_FETCHED:          'Users fetched successfully',
  USER_UPDATED:           'User updated successfully',
  USER_DELETED:           'User deleted successfully',
  USER_NOT_FOUND:         'User not found',
  USER_EMAIL_EXISTS:      'Email address is already in use',
  USER_ROLE_UPDATED:      'User role updated successfully',

  // Trees
  TREE_CREATED:           'Tree created successfully',
  TREE_FETCHED:           'Tree fetched successfully',
  TREES_FETCHED:          'Trees fetched successfully',
  TREE_UPDATED:           'Tree updated successfully',
  TREE_DELETED:           'Tree deleted successfully',
  TREE_NOT_FOUND:         'Tree not found',
  TREE_STATUS_UPDATED:    'Tree status updated successfully',
  TREE_IMAGE_UPLOADED:    'Tree image uploaded successfully',
  TREE_LOG_ADDED:         'Growth log added successfully',
  TREE_LOGS_FETCHED:      'Growth logs fetched successfully',
  TREE_IMAGES_FETCHED:    'Tree images fetched successfully',

  // Tasks
  TASK_CREATED:           'Task created successfully',
  TASK_FETCHED:           'Task fetched successfully',
  TASKS_FETCHED:          'Tasks fetched successfully',
  TASK_UPDATED:           'Task updated successfully',
  TASK_DELETED:           'Task deleted successfully',
  TASK_NOT_FOUND:         'Task not found',
  TASK_STATUS_UPDATED:    'Task status updated successfully',

  // Donations
  DONATION_CREATED:       'Donation recorded successfully',
  DONATION_FETCHED:       'Donation fetched successfully',
  DONATIONS_FETCHED:      'Donations fetched successfully',
  DONATION_UPDATED:       'Donation updated successfully',
  DONATION_DELETED:       'Donation deleted successfully',
  DONATION_NOT_FOUND:     'Donation not found',

  // Campaigns
  CAMPAIGN_CREATED:       'Campaign created successfully',
  CAMPAIGN_FETCHED:       'Campaign fetched successfully',
  CAMPAIGNS_FETCHED:      'Campaigns fetched successfully',
  CAMPAIGN_UPDATED:       'Campaign updated successfully',
  CAMPAIGN_DELETED:       'Campaign deleted successfully',
  CAMPAIGN_NOT_FOUND:     'Campaign not found',

  // Notifications
  NOTIF_CREATED:          'Notification sent successfully',
  NOTIF_FETCHED:          'Notifications fetched successfully',
  NOTIF_READ:             'Notification marked as read',
  NOTIF_ALL_READ:         'All notifications marked as read',
  NOTIF_DELETED:          'Notification deleted successfully',
  NOTIF_NOT_FOUND:        'Notification not found',

  // Feedback
  FEEDBACK_SUBMITTED:     'Feedback submitted successfully',
  FEEDBACK_FETCHED:       'Feedback fetched successfully',
  FEEDBACK_DELETED:       'Feedback deleted successfully',
  FEEDBACK_NOT_FOUND:     'Feedback not found',

  // CMS
  CMS_FETCHED:            'CMS sections fetched successfully',
  CMS_SECTION_FETCHED:    'CMS section fetched successfully',
  CMS_UPDATED:            'CMS section updated successfully',
  CMS_NOT_FOUND:          'CMS section not found',

  // Analytics
  ANALYTICS_FETCHED:      'Analytics data fetched successfully',

  // Generic
  FORBIDDEN:              'You do not have permission to perform this action',
  INTERNAL_ERROR:         'An unexpected error occurred',
  VALIDATION_ERROR:       'Validation failed',
  NOT_FOUND:              'The requested resource was not found',
  NO_FILE:                'No file was provided',
};
