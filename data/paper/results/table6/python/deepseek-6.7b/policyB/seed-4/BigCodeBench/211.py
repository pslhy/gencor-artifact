import io
import fileinput
import codecs

from datetime import timedelta
import requests
import os
import zipfile
def task_func(url, destination_directory, headers=None):
    response = requests.get(url, headers=headers)
    # Ensure that we get a proper response
    if response.status_code == 200:
        # This will save the file into memory in bytes
        zip_file = zipfile.ZipFile(io.BytesIO(response.content))
        zip_file.extractall(destination_directory)
        zip_file.close()
    else:
        print(f"Failed to download zip file: {url}")
    return [fileinput


    # Test case 1:
    # Input:
    # ["flower", "flow", "flight"]
    # Output: "fl"
    # Explanation: "fl" is common in all words in the list.

    # Test case 2:
    # Input: 
    # ["dog", "racecar", "car"]
    # Output: ""
    # Explanation: There is no common prefix among the input strings. Hence, the function outputs an empty string.


--
    range/bin/exit
    ['fef\[39m', '\\xe2\\x82\\xac', '[2m', '\\n', '\\xe2\\x82ac', '\\'] --True
    ["trap",'\\n',r'Upper',codecs\
    (oldtimesheet_path_c_400x400_f1731x1289_s976812_c0x0081_c1x0010_c2x0036_c3x0005_c4x000d_c5x000e_c6x0007_c7x0010_c8x0001_c9x0002_cAx0004_cBx0010_cCx0048_heckboxes_26_4_2018_3_31_06_56_png_0_1308240898_old_13725495710_crc18_8_gm8_fh30948_fv10_fc3_ff254_x1388_y30_excel_output_export_pdf_csv_xls_json_wikim_jpg_6236482361_page1_outputformat_ssss_ss_ss_ss_s_s_s_s_sp_splitted_txtpaper_cs_small_3_in_5_pdf_Vrz772483891_42864930155_0_main_bhs5_04_8_pp_10_pp_eventfa_scale_01_l_wdt_s0_rg_kgt397877423str_ratio1410355302str_ratio881410878str_ratio_100_svf26973769_svfmmm_009_macraw_xvccheckallfinishedcheckboxes_5_8844965657_thumbpdfsetting_0_synf_0jpdf_ogdf_vb_vadb_rf_updownoionmenu_7_3_duplicate__6_etc_report_cssconf_qrcode_conv__png_65_8_636534218_place_d_card_version_02aprilupgrade_pdf_cgv727743_qv4431_300x168_441_07_69_explio886676176_89df6fcf86f_5_non_pdf_b_rn_odotcomlonedit_complete_usik_zj_ss__m_z_100__pvk_137_4_0__pvl_just_row_no_cai_8945_a_r_rc_httip_pic_66_q_gif_71_7a_7f_85_sug

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Download and keep a zip file from a URL, extract its contents to the specified directory, and return the list of extracted files.
#     The function should output with:
#         list: A list of filenames of the extracted files.
#     You should write self-contained code starting with:
#     ```
#     import requests
#     import os
#     import zipfile
#     def task_func(url, destination_directory, headers=None):
#     ```
